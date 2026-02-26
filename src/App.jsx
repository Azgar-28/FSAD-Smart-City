// src/App.jsx

import React, { useState } from 'react';
import Login from './views/Login';
import AdminDashboard from './views/AdminDashboard';
import CitizenDashboard from './views/CitizenDashboard';
import { UserProvider } from './context/UserContext';
import './App.css'; 

function App() {
    const [view, setView] = useState('guest');
    const [username, setUsername] = useState('');

    const handleLogin = (role, user) => {
        setUsername(user);
        setView(role);
    };

    const handleLogout = () => {
        setUsername('');
        setView('guest');
    };

    const renderView = () => {
        switch (view) {
            case 'admin':
                return <AdminDashboard onLogout={handleLogout} username={username} />;
            case 'user':
                return <CitizenDashboard onLogout={handleLogout} username={username} />;
            case 'guest':
            default:
                return <Login onLogin={handleLogin} />;
        }
    };

    return (
        <UserProvider>
            <div className="app-container">
                {renderView()}
            </div>
        </UserProvider>
    );
}

export default App;