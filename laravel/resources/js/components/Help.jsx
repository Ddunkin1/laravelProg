import React, { useState } from 'react';

function Help() {
    const [activeTab, setActiveTab] = useState('getting-started');

    const tabs = [
        { id: 'getting-started', label: 'Getting Started', icon: '🚀' },
        { id: 'faq', label: 'FAQ', icon: '❓' },
        { id: 'contact', label: 'Contact Support', icon: '📧' },
    ];

    const faqs = [
        {
            question: 'How do I add a new student?',
            answer: 'Navigate to the Students page and click the "Add New Student" button. Fill in the required information and click Save.'
        },
        {
            question: 'How do I archive a record?',
            answer: 'Click the "Archive" button next to any student or faculty record. Archived records can be restored from the Archives section in Settings.'
        },
        {
            question: 'How do I change my password?',
            answer: 'Go to My Profile, click the "Change Password" button, enter your current password and new password, then save.'
        },
        {
            question: 'How do I filter students by department?',
            answer: 'On the Students page, use the "Filter by Department" dropdown to select a specific department. You can also filter by year level.'
        },
    ];

    return (
        <div className="container-fluid" style={{ backgroundColor: '#faf8fc', minHeight: '100%', padding: '2rem' }}>
            <h1 className="h3 fw-bold mb-4" style={{ color: '#140d1b' }}>Help & Support</h1>
            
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
                                        fontWeight: activeTab === tab.id ? '600' : '400',
                                        padding: '0.5rem 1rem'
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
                    {activeTab === 'getting-started' && (
                        <div>
                            <h5 className="fw-bold mb-4" style={{ color: '#140d1b' }}>Getting Started with CampusConnect</h5>
                            
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-2" style={{ color: '#6f4c9a' }}>📚 Managing Students</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                                            Add, edit, view, and archive student records. Filter by department and year level for easy management.
                                        </p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-2" style={{ color: '#6f4c9a' }}>👨‍🏫 Managing Faculty</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                                            Manage faculty members, assign departments, and track their information efficiently.
                                        </p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-2" style={{ color: '#6f4c9a' }}>📊 Dashboard Analytics</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                                            View enrollment statistics, calendar events, and department distribution at a glance.
                                        </p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="p-3" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-2" style={{ color: '#6f4c9a' }}>👤 Profile Management</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                                            Update your profile information, upload a photo, and change your password securely.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="alert mt-4" style={{ backgroundColor: '#ede7f3', border: 'none', color: '#140d1b' }}>
                                <strong>💡 Tip:</strong> Use the search and filter features to quickly find specific records.
                            </div>
                        </div>
                    )}

                    {activeTab === 'faq' && (
                        <div>
                            <h5 className="fw-bold mb-4" style={{ color: '#140d1b' }}>Frequently Asked Questions</h5>
                            
                            <div className="accordion" id="faqAccordion">
                                {faqs.map((faq, index) => (
                                    <div key={index} className="mb-3" style={{ border: '1px solid #dacfe7', borderRadius: '8px', overflow: 'hidden' }}>
                                        <h2 className="accordion-header">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#collapse${index}`}
                                                style={{
                                                    backgroundColor: '#faf8fc',
                                                    color: '#140d1b',
                                                    fontWeight: '600',
                                                    fontSize: '0.875rem'
                                                }}
                                            >
                                                {faq.question}
                                            </button>
                                        </h2>
                                        <div
                                            id={`collapse${index}`}
                                            className="accordion-collapse collapse"
                                            data-bs-parent="#faqAccordion"
                                        >
                                            <div className="accordion-body" style={{ backgroundColor: 'white', color: '#6b7280', fontSize: '0.875rem' }}>
                                                {faq.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'contact' && (
                        <div>
                            <h5 className="fw-bold mb-4" style={{ color: '#140d1b' }}>Contact Support</h5>
                            
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="p-4" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-3" style={{ color: '#140d1b' }}>Get in Touch</h6>
                                        <div className="mb-3">
                                            <div className="d-flex align-items-center mb-2">
                                                <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>📧</span>
                                                <div>
                                                    <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Email</small>
                                                    <div style={{ fontSize: '0.875rem', color: '#140d1b' }}>support@campusconnect.com</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="d-flex align-items-center mb-2">
                                                <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>📱</span>
                                                <div>
                                                    <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Phone</small>
                                                    <div style={{ fontSize: '0.875rem', color: '#140d1b' }}>+63 XXX XXX XXXX</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="d-flex align-items-center">
                                                <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>🕐</span>
                                                <div>
                                                    <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Support Hours</small>
                                                    <div style={{ fontSize: '0.875rem', color: '#140d1b' }}>Mon-Fri, 9:00 AM - 5:00 PM</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="p-4" style={{ backgroundColor: '#faf8fc', borderRadius: '8px' }}>
                                        <h6 className="fw-bold mb-3" style={{ color: '#140d1b' }}>Send a Message</h6>
                                        <form>
                                            <div className="mb-3">
                                                <label className="form-label" style={{ fontSize: '0.875rem', fontWeight: '500' }}>Subject</label>
                                                <input type="text" className="form-control" style={{ padding: '0.75rem', fontSize: '0.875rem' }} />
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label" style={{ fontSize: '0.875rem', fontWeight: '500' }}>Message</label>
                                                <textarea className="form-control" rows="4" style={{ padding: '0.75rem', fontSize: '0.875rem' }}></textarea>
                                            </div>
                                            <button type="submit" className="btn" style={{ backgroundColor: '#6f4c9a', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '8px', fontWeight: '500' }}>
                                                Send Message
                                            </button>
                                        </form>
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

export default Help;
