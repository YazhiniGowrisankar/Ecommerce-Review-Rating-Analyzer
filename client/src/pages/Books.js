import React, { useState,useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Added Link for navigation
import './Books.css'; // Custom CSS for styling

import book1 from '../images/book1.jpg';
import book2 from '../images/book2.jpg';
import book3 from '../images/book3.jpg';
import book4 from '../images/book4.jpg';
import book5 from '../images/book5.jpg';
import book6 from '../images/book6.webp';
import book7 from '../images/book7.webp';
import book8 from '../images/book8.webp';
import book9 from '../images/book9.avif';
import book10 from '../images/book10.webp';
import book11 from '../images/book11.jpg';
import book12 from '../images/book12.jpg';
import book13 from '../images/book13.jpg';
import book14 from '../images/book14.jpg';
import book15 from '../images/book15.jpg';
import book16 from '../images/book16.webp';

const booksData = [
    {
        title: "Pachinko",
        author: "Min Jin Lee",
        description: "A multi-generational story with an exquisite, intricate cover design.",
        price: 299,
        mrp: 499,
        discount: 40,
        image: book3,
    },
    {
        title: "The Midnight Library",
        author: "Matt Haig",
        description: "A soul-soothing tale featuring a simple yet inviting and dreamy cover.",
        price: 399,
        mrp: 599,
        discount: 33,
        image: book1,
    },
    {
        title: "The Power of Now",
        author: "Eckhart Tolle",
        description: "A spiritual guide to living in the present moment and finding peace in your everyday life.",
        price: 349,
        mrp: 650,
        discount: 10,
        image: book2,
    },
    {
        title: "My Journey: Transforming Dreams into Actions",
        author: "Dr. A.P.J. Abdul Kalam",
        description: "A personal account of Kalam’s life experiences that shaped his vision and mission.",
        price: 299,
        mrp: 490,
        discount: 15,
        image: book7,
    },
    {
        title: "Blue Planet II",
        author: "Emily Dove",
        description: "An inspiring exploration of the world's oceans, revealing their hidden wonders and the life that thrives beneath the surface, based on the iconic BBC series.",
        price: 589,
        mrp: 980,
        discount: 18,
        image: book11,
    },
    {
        title: "Harry Potter and the Sorcerer’s Stone",
        author: "J.K. Rowling",
        description: "A magical tale of a young wizard’s journey.",
        price: 699,
        mrp: 899,
        discount: 5,
        image: book5,
    },
    {
        title: "Wings of Fire",
        author: "Dr. A.P.J. Abdul Kalam",
        description: "An autobiography of India's Missile Man, showcasing his journey from a humble background to a visionary leader.",
        price: 499,
        mrp: 879,
        discount: 10,
        image: book6,
    },
    {
        title: "Fire Dance",
        author: "Ilana C. Myer",
        description: "A spellbinding tale of magic, intrigue, and destiny in a vividly imagined world.",
        price: 390,
        mrp: 949,
        discount: 8,
        image: book8,
    },
    {
        title: "Enceladus",
        author: "Brandon Q. Morris",
        description: "A gripping hard science fiction story exploring the mysteries of Saturn's icy moon, Enceladus, and its potential to harbor life.",
        price: 570,
        mrp: 799,
        discount: 15,
        image: book9,
    },
    {
        title: "Norse Mythology",
        author: "Neil Gaiman",
        description: "A retelling of classic Norse myths, exploring the legendary tales of gods, giants, and heroes with Gaiman's signature storytelling flair.",
        price: 430,
        mrp: 599,
        discount: 20,
        image: book10,
    },
    {
        title: "Educated",
        author: "Tara Westover",
        description: "A memoir with a minimalist yet thought-provoking cover featuring mountains.",
        price: 650,
        mrp: 899,
        discount: 65,
        image: book4,
    },
    {
        title: "The Sound of the Hours",
        author: "Karen Campbell",
        description: "A historical novel set during the tumultuous times of World War II, weaving a tale of resilience, love, and survival as characters navigate the harsh realities of war in Italy.",
        price: 270,
        mrp: 599,
        discount: 34,
        image: book12,
    },
    {
        title: "Red Start",
        author: "Simon Kevin",
        description: "The story blends action, technology, and the spirit of exploration as a new era for mankind unfolds on the red planet.",
        price: 589,
        mrp: 799,
        discount: 44,
        image: book13,
    },
    {
        title: "Champion's Mind",
        author: "Jim Afremow",
        description: "This book offers powerful mental strategies to help athletes reach their full potential. It helps readers develop a winning mindset both on and off the field.",
        price: 799,
        mrp: 999,
        discount: 54,
        image: book14,
    },
    {
        title: "Zero to One",
        author: "Peter Thiel",
        description: "In *Zero to One*, Peter Thiel discusses how entrepreneurs can create new, groundbreaking technologies that push society forward, rather than just improving on existing ones.",
        price: 299,
        mrp: 459,
        discount: 49,
        image: book15,
    },
    {
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        description: "In *Rich Dad Poor Dad*, teaches important lessons on how the wealthy approach money, investing, and entrepreneurship, offering readers practical advice for achieving financial independence.",
        price: 699,
        mrp: 959,
        discount: 37,
        image: book16,
    },
];

// 📌 Book Component
const Book = ({ book }) => {
    const { title, author, description, image, price, mrp, discount } = book;
    const navigate = useNavigate();
    const [isLiked, setIsLiked] = useState(false);

    // Restore liked state on component mount
    useEffect(() => {
        const user = localStorage.getItem("currentUser");
        if (user) {
            const userLikes = JSON.parse(localStorage.getItem(`likes_${user}`)) || {};
            if (userLikes[title] !== undefined) {
                setIsLiked(userLikes[title]);
            }
        }
    }, [title]);
    
    // Toggle like status
    const handleLike = () => {
        setIsLiked(!isLiked);
        const user = localStorage.getItem("currentUser"); // assuming you store current logged in user

        const userLikes = JSON.parse(localStorage.getItem(`likes_${user}`)) || {};
        userLikes[title] = !isLiked;
        localStorage.setItem(`likes_${user}`, JSON.stringify(userLikes));

    };

    // Navigate to book details
    const handleOrder = () => {
        navigate(`/book/${title.replace(/\s+/g, '-').toLowerCase()}`, { state: book });
    };

    return (
        <div className="book-card">
            <img src={image} alt={title} className="book-image" />
            <div className="book-details">
                <h3 className="book-title">
                    <Link to={`/book/${title.replace(/\s+/g, '-').toLowerCase()}`}>{title}</Link>
                </h3>
                <p className="book-author">by {author}</p>
                <p className="book-description">{description}</p>
                <div className="book-pricing">
                    <span className="price">₹{price}</span>
                    <span className="mrp"> M.R.P: <s>₹{mrp}</s></span>
                    <span className="discount">({discount}% off)</span>
                </div>

                <div className="book-actions">
                    <span className={`emoji ${isLiked ? 'liked' : ''}`} onClick={handleLike} title="Like this book">
                        {isLiked ? '❤️' : '🤍'}
                    </span>
                    <span className="emoji" onClick={handleOrder} title="View Book Details">
                        🛒
                    </span>
                </div>
            </div>
        </div>
    );
};

// 📌 Books Page Component
const Books = () => {
    return (
        <div className="books-page">
            <h1 className="page-title">Our Book Collection</h1>
            <div className="books-list">
                {booksData.map((book, index) => (
                    <Book key={index} book={book} />
                ))}
            </div>
        </div>
    );
};

export default Books;