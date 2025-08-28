// src/components/CreateAccount.js
import React, { useState } from 'react';

const CreateAccount = ({ onCreateSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You would typically send this data to a server
    // For the assignment, we'll just navigate to the account settings page.
    onCreateSuccess();
  };

  return (
    <div className="container">
      <h1>Create your PopX account</h1>
      <form onSubmit={handleSubmit}>
        <input name="fullName" type="text" placeholder="Full Name*" value={formData.fullName} onChange={handleChange} required />
        {/* Other input fields */}
        <div className="radio-group">
          <span>Are you an Agency?*</span>
          <label><input type="radio" name="isAgency" value="yes" checked={formData.isAgency === 'yes'} onChange={handleChange} />Yes</label>
          <label><input type="radio" name="isAgency" value="no" checked={formData.isAgency === 'no'} onChange={handleChange} />No</label>
        </div>
        <button type="submit">Create Account</button>
      </form>
    </div>
  );
};
export default CreateAccount;