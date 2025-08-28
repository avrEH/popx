// src/components/Login.js
import React, { useState } from 'react';
import './Login.css'; // Make sure to import your CSS

const Login = ({ onLoginSuccess }) => {
  // State to hold the user's input for email and password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // State to manage any login error messages
  const [error, setError] = useState('');

  // Dummy credentials for testing purposes
  const DUMMY_EMAIL = 'test@example.com';
  const DUMMY_PASSWORD = 'password123';

  // Handler for form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Check if the entered email and password match the dummy credentials
    if (email === DUMMY_EMAIL && password === DUMMY_PASSWORD) {
      setError(''); // Clear any previous errors
      onLoginSuccess(); // Call the success callback provided by App.js
    } else {
      // If credentials don't match, set an error message
      setError('Invalid email or password. Please try again with test@example.com and password123.');
      console.log('Login failed: Invalid credentials'); // Log to console for debugging
    }
  };

  return (
    <div className="container p-6"> {/* Added padding for better spacing */}
      <h1 className="text-2xl font-bold mb-2">Signin to your PopX account</h1>
      <p className="text-gray-600 text-sm mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col">
        {/* Email Input */}
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
        {/* Password Input */}
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
        {/* Display error message if there is one */}
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {/* Login Button */}
        <button
          type="submit"
          className="w-full p-3 mt-4 rounded-lg bg-purple-500 text-white font-bold hover:bg-purple-600 transition-colors duration-200"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
