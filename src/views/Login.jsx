import React, { useState } from 'react';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [role, setRole] = useState('user');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            onLogin(role, username);
            setIsLoading(false);
        }, 500);
    };

    return (
        <div className="login-wrapper">
            <div className="login-container">
                <div className="login-content">
                    <div className="login-panel">
                        <div className="brand-section">
                            <div className="brand-icon">🏙️</div>
                            <h1 className="brand-title">SmartCity</h1>
                            <p className="brand-subtitle">Intelligent Urban Management System</p>
                        </div>

                        <form id="login-form" onSubmit={handleSubmit} className="login-form">
                            <div className="form-section">
                                <h2>Sign In</h2>
                                <p className="form-subtitle">Welcome back! Please login to your account.</p>
                            </div>

                            <div className="input-group">
                                <label htmlFor="username">Username</label>
                                <input 
                                    type="text" 
                                    id="username" 
                                    placeholder="Enter your username" 
                                    required 
                                    className="login-input"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="password">Password</label>
                                <input 
                                    type="password" 
                                    id="password" 
                                    placeholder="Enter your password" 
                                    required 
                                    className="login-input"
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="role-selector">Account Type</label>
                                <select 
                                    id="role-selector" 
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="login-select"
                                >
                                    <option value="user">👤 Citizen</option>
                                    <option value="admin">👨‍💼 Administrator</option>
                                </select>
                            </div>

                            <div className="remember-forgot">
                                <label className="remember-me">
                                    <input type="checkbox" />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="forgot-link">Forgot Password?</a>
                            </div>

                            <button 
                                type="submit" 
                                className="login-btn"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Signing In...' : 'Sign In'}
                            </button>

                            <p className="signup-prompt">
                                Don't have an account? <a href="#">Sign Up</a>
                            </p>
                        </form>
                    </div>

                    <div className="login-features">
                        <h3>Why SmartCity?</h3>
                        <div className="feature-item">
                            <div className="feature-icon">📊</div>
                            <div>
                                <h4>Real-Time Data</h4>
                                <p>Access live city metrics and analytics</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">🔒</div>
                            <div>
                                <h4>Secure & Reliable</h4>
                                <p>Enterprise-grade security for your data</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">🚀</div>
                            <div>
                                <h4>Fast & Efficient</h4>
                                <p>Built for modern city management</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
