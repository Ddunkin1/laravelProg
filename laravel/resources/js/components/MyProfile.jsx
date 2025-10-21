import React, { useState, useEffect } from 'react';
import api from '../api/axios';

function MyProfile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('personal');
    const [profileImage, setProfileImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [activityLogs, setActivityLogs] = useState([]);
    
    const [personalInfo, setPersonalInfo] = useState({
        name: '',
        email: '',
        phone: '',
        bio: '',
        location: '',
        department: ''
    });
    
    const [passwordData, setPasswordData] = useState({
        current_password: '',
        new_password: '',
        confirm_password: ''
    });
    
    const [passwordStrength, setPasswordStrength] = useState({
        score: 0,
        label: '',
        color: ''
    });

    useEffect(() => {
        fetchUserProfile();
        fetchActivityLogs();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const response = await api.get('/user');
            setUser(response.data);
            setPersonalInfo({
                name: response.data.name || '',
                email: response.data.email || '',
                phone: response.data.phone || '',
                bio: response.data.bio || '',
                location: response.data.location || '',
                department: response.data.department || 'Administration'
            });
            setImagePreview(response.data.profile_image || null);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching profile:', error);
            setLoading(false);
        }
    };

    const fetchActivityLogs = async () => {
        try {
            const response = await api.get('/user/activity-log');
            setActivityLogs(response.data);
        } catch (error) {
            console.error('Error fetching activity logs:', error);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePersonalInfoChange = (e) => {
        setPersonalInfo({
            ...personalInfo,
            [e.target.name]: e.target.value
        });
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData({
            ...passwordData,
            [name]: value
        });
        
        // Check password strength when typing new password
        if (name === 'new_password') {
            checkPasswordStrength(value);
        }
    };
    
    const checkPasswordStrength = (password) => {
        let score = 0;
        if (!password) {
            setPasswordStrength({ score: 0, label: '', color: '' });
            return;
        }
        
        // Length check
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        
        // Character variety checks
        if (/[a-z]/.test(password)) score++; // lowercase
        if (/[A-Z]/.test(password)) score++; // uppercase
        if (/[0-9]/.test(password)) score++; // numbers
        if (/[^a-zA-Z0-9]/.test(password)) score++; // special chars
        
        // Set strength label and color
        let label = '';
        let color = '';
        
        if (score <= 2) {
            label = 'Weak';
            color = '#ef4444';
        } else if (score <= 4) {
            label = 'Medium';
            color = '#f59e0b';
        } else {
            label = 'Strong';
            color = '#10b981';
        }
        
        setPasswordStrength({ score, label, color });
    };

    const handleSavePersonalInfo = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('name', personalInfo.name);
            formData.append('email', personalInfo.email);
            formData.append('phone', personalInfo.phone);
            formData.append('bio', personalInfo.bio);
            formData.append('location', personalInfo.location);
            formData.append('department', personalInfo.department);
            if (profileImage) {
                formData.append('profile_image', profileImage);
            }

            await api.post('/user/update-profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            showSuccess('Profile updated successfully!');
            fetchUserProfile();
            fetchActivityLogs();
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile');
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        
        // Check if new password matches confirm password
        if (passwordData.new_password !== passwordData.confirm_password) {
            alert('New passwords do not match!');
            return;
        }
        
        // Check if new password is same as current password
        if (passwordData.current_password === passwordData.new_password) {
            alert('New password must be different from current password!');
            return;
        }
        
        // Check password strength
        if (passwordStrength.score < 3) {
            const confirm = window.confirm(
                'Your password is ' + passwordStrength.label + '. ' +
                'A strong password should have:\n' +
                '- At least 8 characters\n' +
                '- Uppercase and lowercase letters\n' +
                '- Numbers\n' +
                '- Special characters\n\n' +
                'Do you want to continue with this password?'
            );
            if (!confirm) return;
        }
        try {
            await api.post('/user/change-password', {
                current_password: passwordData.current_password,
                new_password: passwordData.new_password
            });
            
            showSuccess('Password changed successfully!');
            setShowPasswordModal(false);
            fetchActivityLogs();
            setPasswordData({
                current_password: '',
                new_password: '',
                confirm_password: ''
            });
        } catch (error) {
            console.error('Error changing password:', error);
            alert('Failed to change password. Please check your current password.');
        }
    };

    const showSuccess = (message) => {
        setSuccessMessage(message);
        setShowSuccessMessage(true);
        setTimeout(() => setShowSuccessMessage(false), 3000);
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid" style={{ backgroundColor: '#faf8fc', minHeight: '100%', padding: '2rem' }}>
            {/* Success Message */}
            {showSuccessMessage && (
                <div className="alert alert-success" style={{
                    position: 'fixed',
                    top: '20px',
                    right: '20px',
                    zIndex: 9999,
                    minWidth: '300px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                    <strong>✓</strong> {successMessage}
                </div>
            )}

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h3 fw-bold" style={{ color: '#140d1b' }}>My Profile</h1>
                <button 
                    className="btn" 
                    onClick={() => setShowPasswordModal(true)}
                    style={{
                        backgroundColor: '#6f4c9a',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '8px',
                        fontWeight: '500'
                    }}
                >
                    🔒 Change Password
                </button>
            </div>

            <div className="row g-4">
                {/* Left Column - Profile Card */}
                <div className="col-12 col-lg-4">
                    <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body text-center" style={{ padding: '2rem' }}>
                            {/* Profile Image */}
                            <div className="position-relative d-inline-block mb-3">
                                <div style={{
                                    width: '150px',
                                    height: '150px',
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    border: '4px solid #6f4c9a',
                                    margin: '0 auto'
                                }}>
                                    {imagePreview ? (
                                        <img 
                                            src={imagePreview} 
                                            alt="Profile" 
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div style={{
                                            width: '100%',
                                            height: '100%',
                                            backgroundColor: '#e5e7eb',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '3rem',
                                            color: '#9ca3af'
                                        }}>
                                            👤
                                        </div>
                                    )}
                                </div>
                                <label 
                                    htmlFor="profileImageInput" 
                                    style={{
                                        position: 'absolute',
                                        bottom: '5px',
                                        right: '5px',
                                        backgroundColor: '#6f4c9a',
                                        color: 'white',
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        border: '3px solid white',
                                        fontSize: '1.2rem'
                                    }}
                                >
                                    📷
                                </label>
                                <input 
                                    type="file" 
                                    id="profileImageInput" 
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    style={{ display: 'none' }}
                                />
                            </div>

                            {/* User Info */}
                            <h4 className="fw-bold mb-1" style={{ color: '#140d1b' }}>{personalInfo.name}</h4>
                            <p className="text-muted mb-2" style={{ fontSize: '0.9rem' }}>{personalInfo.email}</p>
                            <span style={{
                                backgroundColor: '#f3f0f7',
                                color: '#6f4c9a',
                                padding: '0.25rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.85rem',
                                fontWeight: '500'
                            }}>
                                {personalInfo.department}
                            </span>

                            <hr className="my-4" />

                            {/* Stats */}
                            <div className="row text-center">
                                <div className="col-6">
                                    <div className="fw-bold" style={{ fontSize: '1.5rem', color: '#6f4c9a' }}>Admin</div>
                                    <small className="text-muted">Role</small>
                                </div>
                                <div className="col-6">
                                    <div className="fw-bold" style={{ fontSize: '1.5rem', color: '#6f4c9a' }}>Active</div>
                                    <small className="text-muted">Status</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Info Card */}
                    <div className="card mt-3" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <h6 className="fw-bold mb-3" style={{ color: '#140d1b' }}>Quick Info</h6>
                            <div className="d-flex align-items-center mb-2">
                                <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>📧</span>
                                <div>
                                    <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Email</small>
                                    <div style={{ fontSize: '0.85rem', color: '#374151' }}>{personalInfo.email}</div>
                                </div>
                            </div>
                            <div className="d-flex align-items-center mb-2">
                                <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>📱</span>
                                <div>
                                    <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Phone</small>
                                    <div style={{ fontSize: '0.85rem', color: '#374151' }}>{personalInfo.phone || 'Not set'}</div>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>📍</span>
                                <div>
                                    <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Location</small>
                                    <div style={{ fontSize: '0.85rem', color: '#374151' }}>{personalInfo.location || 'Not set'}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Tabs */}
                <div className="col-12 col-lg-8">
                    <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        {/* Tabs Header */}
                        <div className="card-header" style={{ 
                            backgroundColor: 'white', 
                            borderBottom: '1px solid #e5e7eb',
                            borderRadius: '12px 12px 0 0'
                        }}>
                            <ul className="nav nav-tabs" style={{ border: 'none' }}>
                                <li className="nav-item">
                                    <button 
                                        className={`nav-link ${activeTab === 'personal' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('personal')}
                                        style={{
                                            border: 'none',
                                            backgroundColor: 'transparent',
                                            color: activeTab === 'personal' ? '#6f4c9a' : '#6b7280',
                                            fontWeight: activeTab === 'personal' ? '600' : '400',
                                            borderBottom: activeTab === 'personal' ? '2px solid #6f4c9a' : 'none',
                                            padding: '0.75rem 1.5rem'
                                        }}
                                    >
                                        👤 Personal Information
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button 
                                        className={`nav-link ${activeTab === 'activity' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('activity')}
                                        style={{
                                            border: 'none',
                                            backgroundColor: 'transparent',
                                            color: activeTab === 'activity' ? '#6f4c9a' : '#6b7280',
                                            fontWeight: activeTab === 'activity' ? '600' : '400',
                                            borderBottom: activeTab === 'activity' ? '2px solid #6f4c9a' : 'none',
                                            padding: '0.75rem 1.5rem'
                                        }}
                                    >
                                        📊 Activity Log
                                    </button>
                                </li>
                            </ul>
                        </div>

                        <div className="card-body" style={{ padding: '2rem' }}>
                            {/* Personal Information Tab */}
                            {activeTab === 'personal' && (
                                <form onSubmit={handleSavePersonalInfo}>
                                    <h5 className="fw-bold mb-4" style={{ color: '#140d1b' }}>Edit Personal Information</h5>
                                    
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Full Name *</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                name="name"
                                                value={personalInfo.name}
                                                onChange={handlePersonalInfoChange}
                                                required
                                                style={{ padding: '0.75rem' }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Email *</label>
                                            <input 
                                                type="email" 
                                                className="form-control" 
                                                name="email"
                                                value={personalInfo.email}
                                                onChange={handlePersonalInfoChange}
                                                required
                                                style={{ padding: '0.75rem' }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Phone Number</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                name="phone"
                                                value={personalInfo.phone}
                                                onChange={handlePersonalInfoChange}
                                                placeholder="+63 XXX XXX XXXX"
                                                style={{ padding: '0.75rem' }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Location</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                name="location"
                                                value={personalInfo.location}
                                                onChange={handlePersonalInfoChange}
                                                placeholder="City, Country"
                                                style={{ padding: '0.75rem' }}
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Department</label>
                                            <select 
                                                className="form-select" 
                                                name="department"
                                                value={personalInfo.department}
                                                onChange={handlePersonalInfoChange}
                                                style={{ padding: '0.75rem' }}
                                            >
                                                <option value="Administration">Administration</option>
                                                <option value="IT Department">IT Department</option>
                                                <option value="HR Department">HR Department</option>
                                                <option value="Finance">Finance</option>
                                            </select>
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Bio</label>
                                            <textarea 
                                                className="form-control" 
                                                name="bio"
                                                value={personalInfo.bio}
                                                onChange={handlePersonalInfoChange}
                                                rows="4"
                                                placeholder="Tell us about yourself..."
                                                style={{ padding: '0.75rem' }}
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <button 
                                            type="submit" 
                                            className="btn"
                                            style={{
                                                backgroundColor: '#6f4c9a',
                                                color: 'white',
                                                border: 'none',
                                                padding: '0.75rem 2rem',
                                                borderRadius: '8px',
                                                fontWeight: '500'
                                            }}
                                        >
                                            💾 Save Changes
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Activity Log Tab */}
                            {activeTab === 'activity' && (
                                <div>
                                    <h5 className="fw-bold mb-4" style={{ color: '#140d1b' }}>Recent Activity</h5>
                                    
                                    <div className="timeline">
                                        {activityLogs.length === 0 ? (
                                            <div className="text-center py-4 text-muted">
                                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📋</div>
                                                <div>No activity yet</div>
                                            </div>
                                        ) : (
                                            activityLogs.map((activity, index) => (
                                                <div key={index} className="d-flex mb-3" style={{ paddingBottom: '1rem', borderBottom: index < activityLogs.length - 1 ? '1px solid #e5e7eb' : 'none' }}>
                                                    <div style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '50%',
                                                        backgroundColor: `${activity.color}20`,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '1.2rem',
                                                        marginRight: '1rem',
                                                        flexShrink: 0
                                                    }}>
                                                        {activity.icon}
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        <div className="fw-medium" style={{ color: '#374151' }}>{activity.action}</div>
                                                        <small className="text-muted">{activity.time_ago}</small>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Change Password Modal */}
            {showPasswordModal && (
                <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content" style={{ borderRadius: '12px', border: 'none' }}>
                            <div className="modal-header" style={{ backgroundColor: '#6f4c9a', color: 'white', borderRadius: '12px 12px 0 0' }}>
                                <h5 className="modal-title">🔒 Change Password</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowPasswordModal(false)}></button>
                            </div>
                            <form onSubmit={handleChangePassword}>
                                <div className="modal-body" style={{ padding: '2rem' }}>
                                    <div className="mb-3">
                                        <label className="form-label fw-medium">Current Password *</label>
                                        <input 
                                            type="password" 
                                            className="form-control" 
                                            name="current_password"
                                            value={passwordData.current_password}
                                            onChange={handlePasswordChange}
                                            required
                                            style={{ padding: '0.75rem' }}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-medium">New Password *</label>
                                        <input 
                                            type="password" 
                                            className="form-control" 
                                            name="new_password"
                                            value={passwordData.new_password}
                                            onChange={handlePasswordChange}
                                            required
                                            minLength="8"
                                            style={{ padding: '0.75rem' }}
                                        />
                                        {passwordStrength.label && (
                                            <div className="mt-2">
                                                <div className="d-flex justify-content-between align-items-center mb-1">
                                                    <small className="text-muted">Password Strength:</small>
                                                    <small style={{ color: passwordStrength.color, fontWeight: '600' }}>
                                                        {passwordStrength.label}
                                                    </small>
                                                </div>
                                                <div style={{ 
                                                    width: '100%', 
                                                    height: '4px', 
                                                    backgroundColor: '#e5e7eb',
                                                    borderRadius: '2px',
                                                    overflow: 'hidden'
                                                }}>
                                                    <div style={{
                                                        width: `${(passwordStrength.score / 6) * 100}%`,
                                                        height: '100%',
                                                        backgroundColor: passwordStrength.color,
                                                        transition: 'all 0.3s ease'
                                                    }}></div>
                                                </div>
                                            </div>
                                        )}
                                        <small className="text-muted d-block mt-1">
                                            Use 8+ characters with uppercase, lowercase, numbers & symbols
                                        </small>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-medium">Confirm New Password *</label>
                                        <input 
                                            type="password" 
                                            className="form-control" 
                                            name="confirm_password"
                                            value={passwordData.confirm_password}
                                            onChange={handlePasswordChange}
                                            required
                                            style={{ padding: '0.75rem' }}
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer" style={{ borderTop: '1px solid #e5e7eb' }}>
                                    <button 
                                        type="button" 
                                        className="btn btn-secondary" 
                                        onClick={() => setShowPasswordModal(false)}
                                        style={{ padding: '0.5rem 1.5rem', borderRadius: '8px' }}
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        className="btn"
                                        style={{
                                            backgroundColor: '#6f4c9a',
                                            color: 'white',
                                            border: 'none',
                                            padding: '0.5rem 1.5rem',
                                            borderRadius: '8px'
                                        }}
                                    >
                                        Update Password
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default MyProfile;
