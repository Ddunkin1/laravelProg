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
        <div style={{ minHeight: '100vh', backgroundColor: '#2c3e50' }}>
            <div style={{ 
                backgroundColor: '#34495e', 
                color: 'white', 
                padding: '1rem 2rem',
                fontSize: '1.1rem'
            }}>
                User login
            </div>
            <div className="d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 60px)' }}>
                <div className="bg-white p-5 shadow" style={{ width: '500px', borderRadius: '8px' }}>
                    <div className="d-flex align-items-center mb-4" style={{ fontSize: '0.9rem', color: '#140d1b' }}>
                        <span style={{ marginRight: '8px' }}>🏫</span>
                        <span>Student and Faculty Profile System</span>
                    </div>
                    
                    <h2 className="text-center mb-4 fw-bold" style={{ color: '#140d1b', fontSize: '1.5rem' }}>Login</h2>
                    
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
                                className="form-control"
                                placeholder="Username"
                                style={{ 
                                    border: '1px solid #ddd',
                                    padding: '10px 15px',
                                    borderRadius: '4px'
                                }}
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="form-control"
                                placeholder="Password"
                                style={{ 
                                    border: '1px solid #ddd',
                                    padding: '10px 15px',
                                    borderRadius: '4px'
                                }}
                                required
                            />
                        </div>
                        <div className="d-flex align-items-center justify-content-center gap-3">
                            <button
                                type="submit"
                                className="btn"
                                disabled={loading}
                                style={{
                                    backgroundColor: '#8b7ab8',
                                    color: 'white',
                                    border: 'none',
                                    padding: '8px 40px',
                                    borderRadius: '20px',
                                    fontSize: '0.95rem'
                                }}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </button>
                            <a href="#" style={{ 
                                color: '#8b7ab8', 
                                textDecoration: 'none',
                                fontSize: '0.9rem'
                            }}>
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
