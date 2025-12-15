import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './LoginForm.css'; // Import the CSS for styling

function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate(); // Hook for navigation

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        // Basic validation
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }
        setError('');
    
        try {
            const response = await fetch('http://127.0.0.1:5000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });
    
            const data = await response.json();
            if (response.ok) {
                setSuccessMessage('Login successful!');
                setTimeout(() => {
                    navigate('/books'); // Redirect to authenticated page
                }, 2000);
            } else {
                setError(data.message || 'Something went wrong!');
            }
        } catch (error) {
            setError('Error communicating with the backend.');
        }
    };
    

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <h2>Login</h2>

            <div>
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div>
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            {error && <p className="error">{error}</p>}
            {successMessage && <p className="success">{successMessage}</p>}

            <button type="submit">Login</button>

            <div className="signup-link">
                <p>Don't have an account? <a href="/signup">Sign Up</a></p>
            </div>
        </form>
    );
}

export default LoginForm;
