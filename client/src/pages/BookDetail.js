import React, { useState, useEffect } from 'react';
import StarRating from '../components/StarRating';
import { useLocation, useNavigate } from 'react-router-dom';
import './BookDetail.css';
import axios from 'axios';

const BookDetail = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    // Redirect to books page if no book data is found
    useEffect(() => {
        if (!state) {
            navigate('/books');
        }
    }, [state, navigate]);

    const { title, author, description, image, price, mrp, discount } = state || {};

    // Manage rating state
    const [rating, setRating] = useState(0);
    // Manage feedback state
    const [feedback, setFeedback] = useState('');

    // Load rating and feedback from localStorage on mount
    useEffect(() => {
        if (title) {
            const storedRating = localStorage.getItem(`${title}-rating`);
            if (storedRating) setRating(parseInt(storedRating, 10));

            const storedFeedback = localStorage.getItem(`${title}-feedback`);
            if (storedFeedback) setFeedback(storedFeedback);
        }
    }, [title]);

    // Handle rating update
    const handleRating = (star) => {
        setRating(star);
        localStorage.setItem(`${title}-rating`, star);
    };

    // Handle feedback update
    const handleFeedbackChange = (e) => {
        setFeedback(e.target.value);
        localStorage.setItem(`${title}-feedback`, e.target.value);
    };

    // Handle review submission
    const handleReviewAnalysis = async () => {
        // Assuming you have a way to get the logged-in user's email
        const userEmail = "user_email@example.com";  // Replace with actual logic to get the user's email.

        // Define reviewData object with title, email, rating, and feedback
        const reviewData = {
            email: userEmail,
            title: title,
            feedback: feedback,
            rating: rating
        };

        // Log the review data to confirm it's being captured
        console.log("Submitting review:", reviewData);

        // Validation to make sure feedback is not empty
        if (!feedback.trim()) {
            alert("Please enter your feedback before submitting.");
            return;
        }

        try {
            const response = await axios.post('http://localhost:5000/submit_review', reviewData);
            console.log(response.data);  // Log the response from the backend
            alert("Review submitted successfully!");

            // Clear localStorage after submitting the review so it's fresh for the next user
            localStorage.removeItem(`${title}-rating`);
            localStorage.removeItem(`${title}-feedback`);

            // Reset the state of feedback and rating
            setRating(0);
            setFeedback('');
        } catch (error) {
            console.error("Error submitting review:", error);
            alert("There was an error submitting your review. Please try again.");
        }
    };

    return (
        <div className="book-detail-page">
            <div className="book-detail-container">
                <h1>Book Details</h1>
                <img src={image} alt={title} className="book-detail-image" />
                
                <div className="book-detail-info">
                    <h2>{title}</h2>
                    <h4>by <b>{author}</b></h4>
                    <p>{description}</p>

                    <div className="book-detail-pricing">
                        <span className="price">₹{price}</span>
                        <span className="mrp"> M.R.P: <s>₹{mrp}</s></span>
                        <span className="discount">({discount}% off)</span>
                    </div>

                    {/* Rating Section */}
                    <div className="rating-section">
                        <h2>Rate this Book:</h2>
                        <StarRating rating={rating} setRating={handleRating} />
                    </div>

                    {/* Feedback Section */}
                    <div className="feedback-section">
                        <h2>Give Your Feedback:</h2>
                        <textarea
                            placeholder="Write your feedback here..."
                            value={feedback}
                            onChange={handleFeedbackChange}
                        />
                    </div>

                    {/* Submit Button */}
                    <button className="review-btn" onClick={handleReviewAnalysis}>
                        Submit Review
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookDetail;
