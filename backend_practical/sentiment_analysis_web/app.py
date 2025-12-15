from flask import Flask, request, jsonify, send_file
from flask_bcrypt import Bcrypt
from pymongo import MongoClient
from flask_cors import CORS
from textblob import TextBlob
from xhtml2pdf import pisa
from io import BytesIO
import datetime

app = Flask(__name__)
bcrypt = Bcrypt(app)
CORS(app)  # Enables CORS for all routes

# MongoDB connection
client = MongoClient("mongodb://localhost:27017")
db = client["ecommerce"]
users_collection = db["users"]
reviews_collection = db["reviews"]

# Signup Route
@app.route('/signup', methods=['POST'])
def signup():
    data = request.json
    username = data.get('username')
    email = data['email']
    password = data['password']

    if not username or not email or not password:
        return jsonify({"message": "Please provide all required fields"}), 400

    if users_collection.find_one({"email": email}):
        return jsonify({"message": "User already exists"}), 400

    hashed = bcrypt.generate_password_hash(password).decode('utf-8')

    users_collection.insert_one({
        "username": username,
        "email": email,
        "password": hashed
    })

    return jsonify({"message": "Signup successful"})

# Login Route
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data['email']
    password = data['password']

    user = users_collection.find_one({"email": email})
    if not user:
        return jsonify({"message": "User not found"}), 404

    if bcrypt.check_password_hash(user['password'], password):
        return jsonify({
            "message": "Login successful",
            "email": user['email']
        }), 200
    else:
        return jsonify({"message": "Incorrect password"}), 401

# Review Submission Route
@app.route('/submit_review', methods=['POST'])
def submit_review():
    data = request.json
    user_email = data.get('email')
    title = data.get('title')
    feedback = data.get('feedback')
    rating = data.get('rating')

    if not user_email or not title or not feedback or rating is None:
        return jsonify({"message": "Please provide all required fields"}), 400

    try:
        analysis = TextBlob(feedback)
        polarity = analysis.sentiment.polarity
        sentiment = "positive" if polarity > 0 else "negative" if polarity < 0 else "neutral"
    except Exception as e:
        return jsonify({"message": "Error in sentiment analysis", "error": str(e)}), 500

    reviews_collection.insert_one({
        "email": user_email,
        "title": title,
        "feedback": feedback,
        "rating": rating,
        "sentiment": sentiment,
        "timestamp": datetime.datetime.now()
    })

    return jsonify({"message": "Review submitted successfully!"}), 201

# Retrieve Reviews Route
@app.route('/get_reviews', methods=['GET'])
def get_reviews():
    title = request.args.get('title')

    if not title:
        return jsonify({"message": "Please provide a title"}), 400

    reviews = reviews_collection.find({"title": title})
    reviews_list = []

    for review in reviews:
        timestamp = review.get("timestamp")
        timestamp_str = timestamp.strftime('%Y-%m-%d %H:%M:%S') if timestamp else "No timestamp"

        review_data = {
            "email": review.get("email"),
            "title": review.get("title"),
            "feedback": review.get("feedback"),
            "rating": review.get("rating"),
            "timestamp": timestamp_str,
            "sentiment": review.get("sentiment")
        }
        reviews_list.append(review_data)

    if not reviews_list:
        return jsonify({"message": "No reviews found for this product"}), 404

    return jsonify({"reviews": reviews_list}), 200

# Analyze Sentiment Route
@app.route('/analyze_sentiment', methods=['POST'])
def analyze_sentiment():
    data = request.json
    review = data.get('feedback', '')

    if not review:
        return jsonify({'message': 'No feedback provided'}), 400

    analysis = TextBlob(review)
    polarity = analysis.sentiment.polarity
    sentiment = "positive" if polarity > 0 else "negative" if polarity < 0 else "neutral"

    return jsonify({
        'review': review,
        'sentiment': sentiment,
        'polarity': polarity
    })

# Evaluate Book Route
@app.route('/evaluate_book', methods=['GET'])
def evaluate_book():
    title = request.args.get('title')
    
    if not title:
        return jsonify({"message": "Title parameter is required"}), 400

    try:
        reviews = reviews_collection.find({"title": title})

        if reviews_collection.count_documents({"title": title}) == 0:
            return jsonify({"message": "No reviews found for this book"}), 404

        positive_reviews = 0
        negative_reviews = 0

        for review in reviews:
            sentiment = review.get("sentiment")
            if sentiment == "positive":
                positive_reviews += 1
            elif sentiment == "negative":
                negative_reviews += 1

        total_reviews = positive_reviews + negative_reviews

        if positive_reviews > negative_reviews:
            result = "Worth It!!!"
        elif negative_reviews > positive_reviews:
            result = "Not Worth It!!!"
        else:
            result = "Mixed Feedback!"

        return jsonify({
            "book_title": title,
            "positive_reviews": positive_reviews,
            "negative_reviews": negative_reviews,
            "total_reviews": total_reviews,
            "result": result
        })
    
    except Exception as e:
        return jsonify({"message": str(e)}), 500

# PDF Generation Route
@app.route('/generate_pdf', methods=['GET'])
def generate_pdf():
    title = request.args.get('title')
    html = "<h1>Review Report</h1>"

    if title:
        reviews = list(reviews_collection.find({"title": title}))
        html += f"<h2>For '{title}'</h2>"
        if not reviews:
            html += f"<p>No reviews for this book.</p>"
        else:
            for review in reviews:
                html += f"<p>• Email: {review['email']}<br>Rating: {review['rating']}<br>Sentiment: {review.get('sentiment', 'None')}<br>Feedback: {review['feedback']}</p>"
    else:
        titles = reviews_collection.distinct("title")
        if not titles:
            html += "<p>No books found in the database.</p>"
        for t in titles:
            reviews = list(reviews_collection.find({"title": t}))
            html += f"<h2>For '{t}'</h2>"
            if not reviews:
                html += "<p><i>No reviews for this book.</i></p>"
            else:
                for review in reviews:
                    html += f"<p>• Email: {review['email']}<br>Rating: {review['rating']}<br>Sentiment: {review.get('sentiment', 'None')}<br>Feedback: {review['feedback']}</p>"

    result = BytesIO()
    pisa_status = pisa.CreatePDF(html, dest=result)
    result.seek(0)
    return send_file(result, download_name="review_report.pdf", as_attachment=True)

# Run the app
if __name__ == '__main__':
    app.run(debug=True)

