import React, { useState } from 'react';
import axios from 'axios';

const BookReviewEvaluation = () => {
  const [bookTitle, setBookTitle] = useState('');
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:5000/evaluate_book?title=${bookTitle}`);
      setEvaluationResult(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch book evaluation. Please try again.');
      setEvaluationResult(null);
    }
  };

  return (
    <div>
      <h1>Book Review Evaluation</h1>
      <input
        type="text"
        value={bookTitle}
        onChange={(e) => setBookTitle(e.target.value)}
        placeholder="Enter book title"
      />
      <button 
        onClick={handleSearch} 
        style={{ 
          padding: '10px 20px', 
          backgroundColor: '#007bff', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '6px', 
          cursor: 'pointer', 
          fontSize: '16px', 
          marginTop: '20px' 
        }}
      >
        Search
      </button>

      {error && <p>{error}</p>}

      {evaluationResult && (
        <div>
          <h3>Evaluation for "{evaluationResult.book_title}"</h3>
          <p>Total Reviews: {evaluationResult.total_reviews}</p>
          <p>Positive Reviews: {evaluationResult.positive_reviews}</p>
          <p>Negative Reviews: {evaluationResult.negative_reviews}</p>
          
          {/* Highlighted result */}
          <div 
            style={{
              backgroundColor: '#2ecc71',
              color: '#fff',
              fontSize: '18px',
              fontWeight: 'bold',
              padding: '10px',
              borderRadius: '6px',
              marginTop: '20px',
              textAlign: 'center',
            }}
          >
            Result: {evaluationResult.result}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookReviewEvaluation;
