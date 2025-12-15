// LikesContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

// Create Context
const LikesContext = createContext();

// Likes Provider Component
export const LikesProvider = ({ children }) => {
    const [likedBooks, setLikedBooks] = useState({});

    // Check localStorage for the liked books data on initial load
    useEffect(() => {
        const user = localStorage.getItem("currentUser");
        if (user) {
            const userLikes = JSON.parse(localStorage.getItem(`likes_${user}`)) || {};
            setLikedBooks(userLikes);
        }
    }, []);

    // Function to toggle the like status of a book
    const toggleLike = (bookTitle) => {
        setLikedBooks(prevState => {
            const newLikes = { ...prevState, [bookTitle]: !prevState[bookTitle] };
            const user = localStorage.getItem("currentUser");
            if (user) {
                localStorage.setItem(`likes_${user}`, JSON.stringify(newLikes));
            }
            return newLikes;
        });
    };

    return (
        <LikesContext.Provider value={{ likedBooks, toggleLike }}>
            {children}
        </LikesContext.Provider>
    );
};

// Custom hook to use the likes context
export const useLikes = () => {
    return useContext(LikesContext);
};
