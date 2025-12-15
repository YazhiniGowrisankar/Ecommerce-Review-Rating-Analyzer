import React from 'react';

const Home = () => {
    return (
        <div className="main-content">
            <h1>Welcome to the Book-Store 📖</h1>
            <p>Explore your favorite books with us!</p>
            
            <section className="featured-books">
                <h2>Popular Books</h2>
                <div className="book-list">
                    {/* Example of popular books, you can add dynamic data */}
                    <div className="book-item">
                        <img
                            src="https://via.placeholder.com/150"
                            alt="Book Cover"
                            className="book-image"
                        />
                        <h3>Book Title 1</h3>
                        <p>Book description or summary goes here.</p>
                    </div>
                    <div className="book-item">
                        <img
                            src="https://via.placeholder.com/150"
                            alt="Book Cover"
                            className="book-image"
                        />
                        <h3>Book Title 2</h3>
                        <p>Book description or summary goes here.</p>
                    </div>
                    <div className="book-item">
                        <img
                            src="https://via.placeholder.com/150"
                            alt="Book Cover"
                            className="book-image"
                        />
                        <h3>Book Title 3</h3>
                        <p>Book description or summary goes here.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
