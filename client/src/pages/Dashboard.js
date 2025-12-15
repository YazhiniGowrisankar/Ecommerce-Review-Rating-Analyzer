import React, { useState, useEffect } from 'react';
import BookReviewEvaluation from '../components/BookReviewEvaluation';

const Dashboard = () => {
  const [contentWrapperHover, setContentWrapperHover] = useState(false);
  const [cardHover, setCardHover] = useState(false);
  const [books, setBooks] = useState([]);

  // Fetch both reviewed and non-reviewed books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/evaluate_book?title=book-title'); // Replace with dynamic title if needed
        const data = await response.json();
        setBooks([data]); // Update this to manage multiple books if necessary
      } catch (error) {
        console.error('Error fetching books:', error);
      }
    };

    fetchBooks();
  }, []);

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: '60px',
    paddingBottom: '40px',
    backgroundColor: '#f0f8ff',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  };

  const contentWrapperStyle = {
    width: '80%',
    maxWidth: '1000px',
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '16px',
    boxShadow: contentWrapperHover
      ? '0 12px 60px rgba(0,0,0,0.2)'
      : '0 10px 30px rgba(0,0,0,0.1)',
    transition: 'box-shadow 0.3s ease-in-out',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '36px',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '20px',
    letterSpacing: '1.5px',
  };

  const paragraphStyle = {
    fontSize: '18px',
    color: '#7f8c8d',
    marginBottom: '30px',
    fontStyle: 'italic',
  };

  const cardStyle = {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '16px',
    boxShadow: cardHover
      ? '0 12px 40px rgba(0,0,0,0.2)'
      : '0 10px 30px rgba(0,0,0,0.1)',
    transition: 'box-shadow 0.3s ease-in-out',
    marginTop: '30px',
  };

  const handleDownloadPDF = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/generate_pdf', {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `book_reviews_report.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (error) {
      console.error('Error downloading the PDF:', error);
    }
  };

  return (
    <div style={containerStyle}>
      <div
        style={contentWrapperStyle}
        onMouseEnter={() => setContentWrapperHover(true)}
        onMouseLeave={() => setContentWrapperHover(false)}
      >
        <h1 style={headingStyle}>📚 Welcome to Your Dashboard</h1>
        <p style={paragraphStyle}>Explore and evaluate book reviews effortlessly</p>

        <div
          style={cardStyle}
          onMouseEnter={() => setCardHover(true)}
          onMouseLeave={() => setCardHover(false)}
        >
          {/* Assuming BookReviewEvaluation is a component that displays reviews */}
          <BookReviewEvaluation books={books} />
          
          <div style={{ marginTop: '20px' }}>
            <button
              onClick={handleDownloadPDF}
              style={{
                padding: '10px 20px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: '#2c3e50',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '16px',
              }}
            >
              Download All Book Reviews PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
