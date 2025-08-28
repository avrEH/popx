// src/App.js
import React, { useState } from 'react';
import Welcome from './components/Welcome';
import Login from './components/Login';
import CreateAccount from './components/CreateAccount';
import AccountSettings from './components/AccountSettings';
import './App.css'; // Add global styles here

function App() {
  const [screen, setScreen] = useState('welcome');
  const [user, setUser] = useState(null);

  const handleCreateSuccess = () => {
    // For the assignment, we'll mock user data.
    const mockUser = {
      name: 'Marry Doe',
      email: 'Marry@Gmail.Com',
      profilePic: 'https://via.placeholder.com/150',
      bio: 'Lorem ipsum dolor sit amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam',
    };
    setUser(mockUser);
    setScreen('accountSettings');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return <Welcome onNavigate={setScreen} />;
      case 'login':
        return <Login onLoginSuccess={handleCreateSuccess} />;
      case 'createAccount':
        return <CreateAccount onCreateSuccess={handleCreateSuccess} />;
      case 'accountSettings':
        return <AccountSettings user={user} />;
      default:
        return <Welcome onNavigate={setScreen} />;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
    </div>
  );
}

export default App;