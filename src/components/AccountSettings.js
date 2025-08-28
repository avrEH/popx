// src/components/AccountSettings.js
import React from 'react';

const AccountSettings = ({ user }) => {
  return (
    <div className="container">
      <h1>Account Settings</h1>
      <div className="profile-card">
        <img src={user.profilePic} alt="Profile" />
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      </div>
      <p>{user.bio}</p>
    </div>
  );
};
export default AccountSettings;