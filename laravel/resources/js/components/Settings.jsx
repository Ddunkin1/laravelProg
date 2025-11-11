import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function Settings() {
    const [activeTab, setActiveTab] = useState('general');
    const [isGenerating, setIsGenerating] = useState(false);
    const [reportType, setReportType] = useState('summary');
    const [dateRange, setDateRange] = useState({
        start: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
        end: new Date().toISOString().split('T')[0]
    });

    const generateReport = async () => {
        try {
            setIsGenerating(true);
            
            // Get the authentication token
            const token = localStorage.getItem('token');
            if (!token) {
                throw new Error('Authentication required');
            }
            
            // Prepare the API URL with query parameters
            const apiUrl = `/api/reports/generate?type=${reportType}&date_from=${dateRange.start}&date_to=${dateRange.end}`;
            
            // Make the API request
            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/pdf',
                },
            });
            
            if (!response.ok) {
                throw new Error('Failed to generate report');
            }
            
            // Create a blob from the response and trigger download
            const blob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.setAttribute('download', `${reportType}_report_${new Date().toISOString().split('T')[0]}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            
            // Show success message
            toast.success('Report generated successfully!');
        } catch (error) {
            console.error('Error generating report:', error);
            toast.error(error.message || 'Failed to generate report. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const tabs = [
        { id: 'general', label: 'General', icon: '⚙️' },
        { id: 'archives', label: 'Archives', icon: '📦' },
        { id: 'departments', label: 'Departments & Courses', icon: '🏫' }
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
                        <div className="general-settings">
                            <div className="row">
                                {/* Report Generation Card */}
                                <div className="col-12 mb-4">
                                    <div className="card border-0 shadow-sm">
                                        <div className="card-body">
                                            <h5 className="card-title fw-bold text-primary mb-4">
                                                <i className="fas fa-file-pdf me-2"></i>
                                                Generate System Report
                                            </h5>
                                            
                                            <div className="row">
                                                <div className="col-md-4 mb-3">
                                                    <label className="form-label fw-bold">Report Type</label>
                                                    <select 
                                                        className="form-select" 
                                                        value={reportType}
                                                        onChange={(e) => setReportType(e.target.value)}
                                                    >
                                                        <option value="summary">System Summary</option>
                                                        <option value="students">Students List</option>
                                                        <option value="faculty">Faculty List</option>
                                                        <option value="departments">Departments Overview</option>
                                                        <option value="activity">Activity Logs</option>
                                                    </select>
                                                </div>
                                                
                                                <div className="col-md-3 mb-3">
                                                    <label className="form-label">From Date</label>
                                                    <input 
                                                        type="date"
                                                        className="form-control"
                                                        value={dateRange.start}
                                                        onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                                                    />
                                                </div>
                                                
                                                <div className="col-md-3 mb-3">
                                                    <label className="form-label">To Date</label>
                                                    <input 
                                                        type="date"
                                                        className="form-control"
                                                        value={dateRange.end}
                                                        onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                                                    />
                                                </div>
                                                
                                                <div className="col-md-2 d-flex align-items-end mb-3">
                                                    <button 
                                                        className="btn btn-primary w-100"
                                                        onClick={generateReport}
                                                        disabled={isGenerating}
                                                    >
                                                        {isGenerating ? (
                                                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                                        ) : (
                                                            <i className="fas fa-file-export me-2"></i>
                                                        )}
                                                        Generate
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* General Settings */}
                                <div className="col-12">
                                    <div className="card border-0 shadow-sm">
                                        <div className="card-body">
                                            <h5 className="card-title fw-bold mb-4">General Settings</h5>
                                            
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
                                            
                                            <div className="d-flex justify-content-end">
                                                <button className="btn" style={{ backgroundColor: '#6f4c9a', color: 'white' }}>
                                                    <i className="fas fa-save me-2"></i>
                                                    Save Changes
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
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
                        <div className="system-tab">
                            <div className="row g-4">
                                {/* System Status Card */}
                                <div className="col-12">
                                    <div className="card border-0 shadow-sm">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <h5 className="card-title fw-bold mb-0">System Status</h5>
                                                <span className="badge bg-success">All Systems Operational</span>
                                            </div>
                                            <div className="row g-3">
                                                <div className="col-md-3">
                                                    <div className="p-3 bg-light rounded-3">
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
                                                                <i className="fas fa-server text-primary"></i>
                                                            </div>
                                                            <div>
                                                                <h6 className="mb-0 fw-bold">Server</h6>
                                                                <small className="text-muted">Apache/2.4.54</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-3">
                                                    <div className="p-3 bg-light rounded-3">
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-success bg-opacity-10 p-2 rounded me-3">
                                                                <i className="fas fa-database text-success"></i>
                                                            </div>
                                                            <div>
                                                                <h6 className="mb-0 fw-bold">Database</h6>
                                                                <small className="text-muted">MySQL 8.0.30</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-3">
                                                    <div className="p-3 bg-light rounded-3">
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-info bg-opacity-10 p-2 rounded me-3">
                                                                <i className="fas fa-code text-info"></i>
                                                            </div>
                                                            <div>
                                                                <h6 className="mb-0 fw-bold">PHP</h6>
                                                                <small className="text-muted">8.1.10</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-md-3">
                                                    <div className="p-3 bg-light rounded-3 h-100">
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-warning bg-opacity-10 p-2 rounded me-3">
                                                                <i className="fab fa-laravel text-warning"></i>
                                                            </div>
                                                            <div>
                                                                <h6 className="mb-0 fw-bold">Laravel</h6>
                                                                <small className="text-muted">v9.0.0</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Quick Actions */}
                                <div className="col-md-4">
                                    <div className="card border-0 shadow-sm h-100">
                                        <div className="card-body">
                                            <h5 className="card-title fw-bold mb-4">Quick Actions</h5>
                                            
                                            <div className="d-grid gap-2">
                                                <button className="btn btn-outline-primary text-start">
                                                    <i className="fas fa-sync-alt me-2"></i>
                                                    Clear Application Cache
                                                </button>
                                                <button className="btn btn-outline-secondary text-start">
                                                    <i className="fas fa-database me-2"></i>
                                                    Backup Database
                                                </button>
                                                <button className="btn btn-outline-info text-start">
                                                    <i className="fas fa-search me-2"></i>
                                                    View System Logs
                                                </button>
                                                <button className="btn btn-outline-warning text-start">
                                                    <i className="fas fa-tools me-2"></i>
                                                    Maintenance Mode
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* System Information */}
                                <div className="col-md-8">
                                    <div className="card border-0 shadow-sm h-100">
                                        <div className="card-body">
                                            <h5 className="card-title fw-bold mb-4">System Information</h5>
                                            
                                            <div className="row g-3">
                                                <div className="col-md-6">
                                                    <div className="p-3 bg-light rounded-3">
                                                        <h6 className="fw-bold mb-3">Application</h6>
                                                        <div className="mb-2 d-flex justify-content-between">
                                                            <span className="text-muted">Version:</span>
                                                            <span className="fw-medium">1.0.0</span>
                                                        </div>
                                                        <div className="mb-2 d-flex justify-content-between">
                                                            <span className="text-muted">Environment:</span>
                                                            <span className="badge bg-info">Development</span>
                                                        </div>
                                                        <div className="mb-2 d-flex justify-content-between">
                                                            <span className="text-muted">Last Updated:</span>
                                                            <span>Nov 12, 2025</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="p-3 bg-light rounded-3">
                                                        <h6 className="fw-bold mb-3">Resources</h6>
                                                        <div className="mb-2">
                                                            <div className="d-flex justify-content-between mb-1">
                                                                <span className="text-muted">Storage:</span>
                                                                <span>2.5 GB / 10 GB</span>
                                                            </div>
                                                            <div className="progress" style={{height: '6px'}}>
                                                                <div className="progress-bar bg-success" style={{width: '25%'}}></div>
                                                            </div>
                                                        </div>
                                                        <div className="mb-2">
                                                            <div className="d-flex justify-content-between mb-1">
                                                                <span className="text-muted">Memory Usage:</span>
                                                                <span>256 MB / 512 MB</span>
                                                            </div>
                                                            <div className="progress" style={{height: '6px'}}>
                                                                <div className="progress-bar bg-warning" style={{width: '50%'}}></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Settings;
