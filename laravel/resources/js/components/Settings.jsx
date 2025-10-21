import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Settings() {
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: 'General', icon: '⚙️' },
        { id: 'archives', label: 'Archives', icon: '📦' },
        { id: 'departments', label: 'Departments & Courses', icon: '🏫' },
        { id: 'system', label: 'System', icon: '🔧' },
    ];

    return (
        <div className="container-fluid" style={{ backgroundColor: '#faf8fc', minHeight: '100%', padding: '2rem' }}>
            <h1 className="h3 fw-bold mb-4" style={{ color: '#140d1b' }}>Settings</h1>
            
            <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                {/* Tabs Navigation */}
                <div className="card-header bg-white" style={{ borderBottom: '2px solid #ede7f3' }}>
                    <ul className="nav nav-tabs card-header-tabs" style={{ borderBottom: 'none' }}>
                        {tabs.map(tab => (
                            <li className="nav-item" key={tab.id}>
                                <button
                                    className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        border: 'none',
                                        backgroundColor: activeTab === tab.id ? '#6f4c9a' : 'transparent',
                                        color: activeTab === tab.id ? 'white' : '#140d1b',
                                        borderRadius: '8px',
                                        marginRight: '0.5rem',
                                        fontWeight: activeTab === tab.id ? 'bold' : 'normal'
                                    }}
                                >
                                    <span className="me-2">{tab.icon}</span>
                                    {tab.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Tab Content */}
                <div className="card-body p-4">
                    {activeTab === 'general' && (
                        <div>
                            <h5 className="fw-bold mb-4">General Settings</h5>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold">Application Name</h6>
                                        <input type="text" className="form-control" defaultValue="CampusConnect" />
                                    </div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold">Time Zone</h6>
                                        <select className="form-select">
                                            <option>UTC+08:00 (Manila)</option>
                                            <option>UTC+00:00 (UTC)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12 mb-3">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold">Email Notifications</h6>
                                        <div className="form-check form-switch">
                                            <input className="form-check-input" type="checkbox" id="emailNotif" defaultChecked />
                                            <label className="form-check-label" htmlFor="emailNotif">
                                                Send email notifications for new registrations
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button className="btn mt-3" style={{ backgroundColor: '#6f4c9a', color: 'white' }}>
                                Save Changes
                            </button>
                        </div>
                    )}

                    {activeTab === 'archives' && (
                        <div>
                            <h5 className="fw-bold mb-4">Archived Records</h5>
                            <p className="text-muted mb-4">Manage archived students and faculty members. You can restore or permanently delete records.</p>
                            
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <Link to="/students/archived" className="text-decoration-none">
                                        <div className="card h-100" style={{ border: '2px solid #dacfe7', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s' }}
                                            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#6f4c9a'}
                                            onMouseLeave={(e) => e.currentTarget.style.borderColor = '#dacfe7'}>
                                            <div className="card-body text-center p-4">
                                                <div className="mb-3" style={{ fontSize: '3rem' }}>📚</div>
                                                <h5 className="fw-bold" style={{ color: '#140d1b' }}>Archived Students</h5>
                                                <p className="text-muted">View and manage archived student records</p>
                                                <span className="btn btn-sm" style={{ backgroundColor: '#ede7f3', color: '#6f4c9a' }}>View Archives →</span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                                <div className="col-md-6">
                                    <Link to="/faculties/archived" className="text-decoration-none">
                                        <div className="card h-100" style={{ border: '2px solid #dacfe7', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s' }}
                                            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#6f4c9a'}
                                            onMouseLeave={(e) => e.currentTarget.style.borderColor = '#dacfe7'}>
                                            <div className="card-body text-center p-4">
                                                <div className="mb-3" style={{ fontSize: '3rem' }}>👨‍🏫</div>
                                                <h5 className="fw-bold" style={{ color: '#140d1b' }}>Archived Faculties</h5>
                                                <p className="text-muted">View and manage archived faculty records</p>
                                                <span className="btn btn-sm" style={{ backgroundColor: '#ede7f3', color: '#6f4c9a' }}>View Archives →</span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'departments' && (
                        <div>
                            <h5 className="fw-bold mb-4">Departments & Courses Management</h5>
                            <p className="text-muted mb-4">Manage academic departments and courses offered by the institution.</p>
                            
                            <div className="alert" style={{ backgroundColor: '#ede7f3', border: 'none', color: '#140d1b' }}>
                                <strong>ℹ️ Note:</strong> Department and course management features will be available soon.
                            </div>

                            <div className="row mt-4">
                                <div className="col-md-6">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-3">Quick Stats</h6>
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>Total Departments:</span>
                                            <strong>2</strong>
                                        </div>
                                        <div className="d-flex justify-content-between">
                                            <span>Total Courses:</span>
                                            <strong>2</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'system' && (
                        <div>
                            <h5 className="fw-bold mb-4">System Information</h5>
                            
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold">Application Version</h6>
                                        <p className="mb-0">v1.0.0</p>
                                    </div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold">Database Status</h6>
                                        <span className="badge bg-success">Connected</span>
                                    </div>
                                </div>
                            </div>

                            <div className="row mt-3">
                                <div className="col-md-12">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-3">System Maintenance</h6>
                                        <button className="btn btn-outline-danger me-2">Clear Cache</button>
                                        <button className="btn btn-outline-warning">Backup Database</button>
                                    </div>
                                </div>
                            </div>

                            <div className="alert alert-warning mt-4">
                                <strong>⚠️ Warning:</strong> System maintenance actions should only be performed by authorized administrators.
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Settings;
