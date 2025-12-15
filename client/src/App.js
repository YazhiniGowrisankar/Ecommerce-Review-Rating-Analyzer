import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './Styles.css'; // Updated styles
import './App.css';
import fictionImg from './images/fiction.webp';
import NonFictionImg from './images/Non_Fiction.avif';
import ChildreImg from './images/children.jpg';

import book17 from './images/book17.jpg';
import book18 from './images/book18.jpg';
import book19 from './images/book19.jpg';

// Import Pages
import Books from './pages/Books';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import BookDetail from './pages/BookDetail';

// Import ProtectedRoute Component
import ProtectedRoute from './components/ProtectedRoute';
import BookReviewEvaluation from './components/BookReviewEvaluation';

// Navbar for the landing page, login, and signup (Home, Login, Signup)
const LandingNavbar = () => (
  <nav className="navbar">
    <div className="logo">📚 Book-Store</div>
    <ul className="nav-links">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/login">Login</Link></li>
      <li><Link to="/signup">Sign Up</Link></li>
    </ul>
  </nav>
);

// UserNavbar with Logout button
const UserNavbar = ({ handleLogout }) => (
  <nav className="navbar">
    <div className="logo">📚 Book-Store</div>
    <ul className="nav-links">
      <li><Link to="/dashboard">Dashboard⬆</Link></li>
      <li><Link to="/books">Books 📖</Link></li>
      <li><Link to="/contact">Contact 📱</Link></li>
      <li><button onClick={handleLogout}>Logout</button></li> {/* Logout button */}
    </ul>
  </nav>
);

function App() {
  const [books, setBooks] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/books") // Flask API endpoint
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error fetching books:", error));

    const storedAuth = localStorage.getItem("auth");
    if (storedAuth === "true") setIsAuthenticated(true);
  }, []);

  // Logout handler
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("auth");
    window.location.href = '/books';
  };

  const handleExploreNow = () => {
    setIsAuthenticated(true);
    localStorage.setItem("auth", "true");
  };

  return (
    <Router>
      <div className="landing-page">
        {/* Render the appropriate navbar based on authentication status */}
        <header>
          {/* If authenticated, show UserNavbar, otherwise show LandingNavbar */}
          {isAuthenticated ? (
            <UserNavbar handleLogout={handleLogout} />
          ) : (
            <LandingNavbar />
          )}
        </header>

        <Routes>
          {/* Default Landing Page */}
          <Route
            path="/"
            element={
              <>
                {/* Show Explore Now section initially */}
                {!isAuthenticated && (
                  <>
                    <section className="banner">
                      <h2>Your One-Stop Shop for Amazing Books</h2>
                      <p>Explore a wide collection of books for every reader.</p>
                      <button className="explore-btn" onClick={handleExploreNow}>Explore Now</button>
                    </section>

                    <section className="features">
                      <h2>Featured Categories</h2>
                      <div className="feature-cards">
                        <div className="card">
                          <img
                            src={fictionImg}
                            alt="Fiction Books"
                            className="card-image"
                          />
                          <h3>Fiction</h3>
                          <p>
                            Discover a variety of fictional books to spark your
                            imagination.
                          </p>
                        </div>
                        <div className="card">
                          <img
                            src={NonFictionImg}
                            alt="Non-Fiction Books"
                            className="card-image"
                          />
                          <h3>Non-Fiction</h3>
                          <p>
                            Explore real stories and insightful knowledge.
                          </p>
                        </div>
                        <div className="card">
                          <img
                            src={ChildreImg}
                            alt="Children's Books"
                            className="card-image"
                          />
                          <h3>Children's Books</h3>
                          <p>
                            Engage young minds with fun and educational books.
                          </p>
                        </div>
                      </div>
                    </section>
                  </>
                )}

                {/* Show the main content after 'Explore Now' button is clicked */}
                {isAuthenticated && (
                  <div className="main-content" style={{ background: "linear-gradient(135deg, #2c3e50, #4ca1af)", padding: "40px 60px", borderRadius: "10px", boxShadow: "0 4px 8px rgba(60, 59, 59, 0.2)" }}>
                    <h1 style={{ color: "#f0f0f0", textAlign: "center", fontSize: "2.5rem", marginBottom: "20px" }}>
                      Discover Your Next Adventure 📖
                    </h1>
                    <p style={{ color: "#dcdcdc", textAlign: "center", fontSize: "1.2rem", marginBottom: "30px" }}>
                      Dive into a world of imagination, knowledge, and discovery with our curated selection of books.
                    </p>

                    <section className="featured-books" style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
                      <div className="book-card" style={{ background: "#3b3b3b", padding: "20px", borderRadius: "10px", textAlign: "center", width: "250px", boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", transition: "transform 0.3s" }}>
                        <img
                          src={book17}
                          alt="Book Cover"
                          style={{ borderRadius: "8px", marginBottom: "10px", width: "90%" }}
                        />
                        <h3 style={{ color: "#e0e0e0", fontSize: "1.5rem", marginBottom: "10px" }}>Finding Wonders✨🪄</h3>
                        <p style={{ color: "#b0b0b0", fontSize: "1rem" }}>
                          Embark on an intellectual journey through this inspiring book.
                        </p>
                      </div>

                      <div className="book-card" style={{ background: "#3b3b3b", padding: "20px", borderRadius: "10px", textAlign: "center", width: "250px", boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", transition: "transform 0.3s" }}>
                        <img
                          src={book18}
                          alt="Book Cover"
                          style={{ borderRadius: "8px", marginBottom: "10px", width: "90%" }}
                        />
                        <h3 style={{ color: "#e0e0e0", fontSize: "1.5rem", marginBottom: "10px" }}>Tales of Wonder</h3>
                        <p style={{ color: "#b0b0b0", fontSize: "1rem" }}>
                          A collection of fascinating stories to ignite your imagination.
                        </p>
                      </div>

                      <div className="book-card" style={{ background: "#3b3b3b", padding: "20px", borderRadius: "10px", textAlign: "center", width: "250px", boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", transition: "transform 0.3s" }}>
                        <img
                          src={book19}
                          alt="Book Cover"
                          style={{ borderRadius: "8px", marginBottom: "10px", width: "90%" }}
                        />
                        <h3 style={{ color: "#e0e0e0", fontSize: "1.5rem", marginBottom: "10px" }}>The Knowledge Hub</h3>
                        <p style={{ color: "#b0b0b0", fontSize: "1rem" }}>
                          Dive deep into the world of knowledge and facts with this gem.
                        </p>
                      </div>
                    </section>
                    
                    <section className="book-details" style={{ marginTop: "40px", color: "#dcdcdc", textAlign: "center" }}>
                      <h2 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>Why Choose Our Store?</h2>
                      <p style={{ fontSize: "1.2rem", lineHeight: "1.6", margin: "0 auto", maxWidth: "800px" }}>
                        Our collection is carefully curated to cater to every type of reader. Whether you're into fiction, non-fiction, or children's books, you'll find something to fall in love with. Plus, we offer competitive prices and fast shipping, making it easy for you to get your hands on the books you love.
                      </p>
                    </section>
                  </div>
                )}
              </>
            }
          />

          {/* Protected Routes */}
          
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/books" element={<Books books={books} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/book/:title" element={<BookDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;