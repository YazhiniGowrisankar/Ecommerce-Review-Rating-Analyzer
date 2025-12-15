# E-Commerce Product Review Rating Analysis

## Overview
This project analyzes product reviews for books on an e-commerce platform. The system helps users determine whether a book is worth purchasing based on user reviews and ratings. 👍

- **Frontend**: Built with React to display book information, ratings, and user feedback. 💻
- **Backend**: Python with Flask, used to process and analyze reviews, handle requests, and communicate with the database. 🐍
- **Database**: MongoDB to store book details, reviews, and ratings. 📚

## Features
- **Search Books**: Users can search for books based on title or author. 🔍
- **View Book Information**: Detailed book information along with the average rating and reviews. 📖
- **Rate Books**: Users can give a rating for each book they review. ⭐
- **Product Worth Analysis**: Based on the reviews and ratings, the system will analyze whether a book is "Worth" or "Not Worth" purchasing. 🛍️

## Technology Stack
- **Frontend**: React.js 💻
- **Backend**: Python (Flask) 🐍
- **Database**: MongoDB 🗃️
- **Library**: TextBlob (for sentiment analysis) 💬

## Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/YazhiniGowrisankar/Ecommerce-Review-Rating-Analyzer.git


## Install Dependencies

### Frontend (React)

1. Navigate to the frontend folder:
    ```bash
    cd frontend
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Start React app:
    ```bash
    npm start
    ```
### Backend (Flask)

1. Navigate to the backend folder:
    ```bash
    cd backend
    ```
2. Install dependencies:
    ```bash
    pip install flask textblob pymongo
    python -m textblob.download_corpora
    ```
3. Start the server:
    ```bash
    python app.py
    ```
    
## MongoDB

- Stores book data, reviews, and user ratings.
