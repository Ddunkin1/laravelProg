import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/login', {
                username,
                password
            });

            // Store token in localStorage
            localStorage.setItem('auth_token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            // Redirect to dashboard
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-header">
                User login
            </div>
            <div className="d-flex align-items-center justify-content-center login-wrapper">
                <div className="bg-white p-5 shadow login-card">
                    <div className="d-flex align-items-center mb-4 login-subtitle">
                        <span style={{ marginRight: '8px' }}>🏫</span>
                        <span>Student and Faculty Profile System</span>
                    </div>
                    
                    <h2 className="text-center mb-4 fw-bold login-title">Login</h2>
                    
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="form-control login-input"
                                placeholder="Username"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="form-control login-input"
                                placeholder="Password"
                                required
                            />
                        </div>
                        <div className="d-flex align-items-center justify-content-center gap-3">
                            <button
                                type="submit"
                                className="btn login-button"
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </button>
                            <a href="#" className="login-forgot">
                                Forgot Password?
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
