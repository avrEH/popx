// src/components/Welcome.js
import React from 'react';
import './Welcome.css'; // Add CSS for styling

const Welcome = ({ onNavigate }) => {
  return (
    <div className="container">
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <button onClick={() => onNavigate('createAccount')}>Create Account</button>
      <button onClick={() => onNavigate('login')}>Already Registered? Login</button>
    </div>
  );
};
export default Welcome;