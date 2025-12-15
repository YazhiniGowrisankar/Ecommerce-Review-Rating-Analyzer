// StarRating.js
import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import './StarRating.css'; // Import the CSS for styling

const StarRating = ({ rating, setRating }) => {
  const [hover, setHover] = useState(null);

  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          size={30}
          className="star"
          color={star <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(null)}
        />
      ))}
    </div>
  );
};

export default StarRating;
