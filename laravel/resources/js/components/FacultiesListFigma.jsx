import React, { useState, useEffect } from 'react';
import api from '../api/axios';

function FacultiesListFigma() {
    const [faculties, setFaculties] = useState([]);
    const [filteredFaculties, setFilteredFaculties] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentFaculty, setCurrentFaculty] = useState(null);
    const [filterDepartment, setFilterDepartment] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        faculty_id: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender: '',
        date_of_birth: '',
        contact_number: '',
        email: '',
        address_line: '',
        city: '',
        province: '',
        zip_code: '',
        department_id: '',
        specialization: '',
        rank: '',
        status: 'Active'
    });

    useEffect(() => {
        fetchFaculties();
        fetchDepartments();
    }, []);

    const fetchFaculties = async () => {
        try {
            const response = await api.get('/faculties');
            setFaculties(response.data);
            setFilteredFaculties(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching faculties:', error);
            setLoading(false);
        }
    };

    // Filter faculties when filters change
    useEffect(() => {
        let filtered = faculties;

        if (filterDepartment) {
            filtered = filtered.filter(f => f.department_id == filterDepartment);
        }

        if (searchTerm) {
            filtered = filtered.filter(f => 
                `${f.first_name} ${f.middle_name} ${f.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                f.faculty_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                f.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredFaculties(filtered);
    }, [filterDepartment, searchTerm, faculties]);

    const fetchDepartments = async () => {
        try {
            const response = await api.get('/departments');
            setDepartments(response.data);
        } catch (error) {
            console.error('Error fetching departments:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to archive this faculty?')) {
            try {
                await api.delete(`/faculties/${id}`);
                fetchFaculties();
            } catch (error) {
                console.error('Error deleting faculty:', error);
                alert('Failed to archive faculty');
            }
        }
    };

    const handleOpenModal = (faculty = null) => {
        if (faculty) {
            setEditMode(true);
            setCurrentFaculty(faculty);
            setFormData({
                faculty_id: faculty.faculty_id || '',
                first_name: faculty.first_name || '',
                middle_name: faculty.middle_name || '',
                last_name: faculty.last_name || '',
                gender: faculty.gender || '',
                date_of_birth: faculty.date_of_birth || '',
                contact_number: faculty.contact_number || '',
                email: faculty.email || '',
                address_line: faculty.address_line || '',
                city: faculty.city || '',
                province: faculty.province || '',
                zip_code: faculty.zip_code || '',
                department_id: faculty.department_id || '',
                specialization: faculty.specialization || '',
                rank: faculty.rank || '',
                status: faculty.status || 'Active'
            });
        } else {
            setEditMode(false);
            setCurrentFaculty(null);
            setFormData({
                faculty_id: '',
                first_name: '',
                middle_name: '',
                last_name: '',
                gender: '',
                date_of_birth: '',
                contact_number: '',
                email: '',
                address_line: '',
                city: '',
                province: '',
                zip_code: '',
                department_id: '',
                specialization: '',
                rank: '',
                status: 'Active'
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditMode(false);
        setCurrentFaculty(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put(`/faculties/${currentFaculty.id}`, formData);
                alert('Faculty updated successfully!');
            } else {
                await api.post('/faculties', formData);
                alert('Faculty added successfully!');
            }
            handleCloseModal();
            fetchFaculties();
        } catch (error) {
            console.error('Error saving faculty:', error);
            alert(error.response?.data?.message || 'Failed to save faculty');
        }
    };

    if (loading) return <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;

    return (
        <div className="container-fluid" style={{ backgroundColor: '#faf8fc', minHeight: '100vh', padding: '2rem' }}>
            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h3 fw-bold mb-1" style={{ color: '#140d1b' }}>Faculties</h1>
                    <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>Manage faculty records and information</p>
                </div>
                <button 
                    className="btn btn-primary d-flex align-items-center gap-2" 
                    style={{ 
                        backgroundColor: '#6f4c9a', 
                        border: 'none',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '8px',
                        fontWeight: '500'
                    }}
                    onClick={() => handleOpenModal()}
                >
                    <span style={{ fontSize: '1.1rem' }}>+</span>
                    <span>Add Faculty</span>
                </button>
            </div>

            {/* Filters Card */}
            <div className="card mb-4" style={{ 
                border: '1px solid #dacfe7', 
                borderRadius: '12px', 
                backgroundColor: 'white'
            }}>
                <div className="card-body" style={{ padding: '1.5rem' }}>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label fw-bold mb-2" style={{ fontSize: '0.875rem', color: '#140d1b' }}>Search</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                placeholder="Search by name, ID, or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    border: '1px solid #dacfe7',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    fontSize: '0.875rem'
                                }}
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold mb-2" style={{ fontSize: '0.875rem', color: '#140d1b' }}>Filter by Department</label>
                            <select 
                                className="form-select"
                                value={filterDepartment}
                                onChange={(e) => setFilterDepartment(e.target.value)}
                                style={{
                                    border: '1px solid #dacfe7',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    fontSize: '0.875rem'
                                }}
                            >
                                <option value="">All Departments</option>
                                {departments.map(dept => (
                                    <option key={dept.id} value={dept.id}>{dept.department_name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {(filterDepartment || searchTerm) && (
                        <div className="mt-3 pt-3" style={{ borderTop: '1px solid #e5e7eb' }}>
                            <div className="d-flex justify-content-between align-items-center">
                                <small style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                                    Showing <strong>{filteredFaculties.length}</strong> of <strong>{faculties.length}</strong> faculty members
                                </small>
                                <button 
                                    className="btn btn-sm" 
                                    onClick={() => { setFilterDepartment(''); setSearchTerm(''); }}
                                    style={{
                                        color: '#ef4444',
                                        border: 'none',
                                        background: 'transparent',
                                        fontSize: '0.875rem',
                                        fontWeight: '500'
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Table Card */}
            <div className="card" style={{ 
                border: '1px solid #e5e7eb', 
                borderRadius: '12px', 
                backgroundColor: 'white',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                overflow: 'hidden'
            }}>
                <div className="table-responsive">
                    <table className="table table-hover mb-0" style={{ borderCollapse: 'collapse' }}>
                        <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                            <tr>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '1px solid #e5e7eb'
                                }}>Faculty ID</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Name</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Date of Birth</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Gender</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Email</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Department</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Specialization</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Rank</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Status</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    textAlign: 'right',
                                    width: '220px',
                                    minWidth: '220px'
                                }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredFaculties.length === 0 ? (
                                <tr>
                                    <td colSpan="10" className="text-center py-5" style={{ color: '#9ca3af' }}>
                                        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>👨‍🏫</div>
                                        <div style={{ fontSize: '0.875rem', fontWeight: '500' }}>No faculty members found</div>
                                        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Try adjusting your filters</div>
                                    </td>
                                </tr>
                            ) : (
                                filteredFaculties.map((faculty, index) => (
                                    <tr key={faculty.id} style={{ 
                                        borderBottom: index !== filteredFaculties.length - 1 ? '1px solid #f3f4f6' : 'none'
                                    }}>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#6366f1',
                                            fontWeight: '500',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{faculty.faculty_id}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#111827',
                                            fontWeight: '500',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{`${faculty.first_name} ${faculty.middle_name ? faculty.middle_name + ' ' : ''}${faculty.last_name}`}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{faculty.date_of_birth ? new Date(faculty.date_of_birth).toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' }) : 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{faculty.gender || 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#6b7280',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{faculty.email}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{faculty.department?.department_name || 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{faculty.specialization || 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{faculty.rank || 'N/A'}</td>
                                        <td style={{ padding: '1rem 1.5rem', borderRight: '1px solid #f3f4f6' }}>
                                            <span style={{
                                                display: 'inline-block',
                                                padding: '0.25rem 0.75rem',
                                                fontSize: '0.75rem',
                                                fontWeight: '600',
                                                borderRadius: '9999px',
                                                backgroundColor: faculty.status === 'Active' ? '#10b981' : '#6b7280',
                                                color: 'white'
                                            }}>
                                                {faculty.status}
                                            </span>
                                        </td>
                                        <td style={{ 
                                            padding: '0.75rem 1.5rem',
                                            width: '220px',
                                            minWidth: '220px',
                                            textAlign: 'right'
                                        }}>
                                            <div style={{ 
                                                display: 'inline-flex', 
                                                gap: '0.5rem',
                                                marginLeft: 'auto',
                                                width: 'auto'
                                            }}>
                                                <span 
                                                    onClick={() => handleOpenModal(faculty)}
                                                    style={{
                                                        color: '#6b7280',
                                                        fontSize: '0.875rem',
                                                        padding: '0.25rem 0.5rem',
                                                        cursor: 'pointer',
                                                        transition: 'color 0.2s',
                                                        ':hover': {
                                                            color: '#4b5563'
                                                        }
                                                    }}
                                                >
                                                    View
                                                </span>
                                                <span style={{ color: '#e5e7eb' }}>|</span>
                                                <span 
                                                    onClick={() => handleDelete(faculty.id)}
                                                    style={{
                                                        color: '#6b7280',
                                                        fontSize: '0.875rem',
                                                        padding: '0.25rem 0.5rem',
                                                        cursor: 'pointer',
                                                        transition: 'color 0.2s',
                                                        ':hover': {
                                                            color: '#4b5563'
                                                        }
                                                    }}
                                                >
                                                    Archive
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', overflowY: 'auto' }}>
                    <div className="modal-dialog modal-lg" style={{ maxHeight: '90vh', margin: '1.75rem auto' }}>
                        <div className="modal-content">
                            <div className="modal-header" style={{ backgroundColor: '#6f4c9a', color: 'white' }}>
                                <h5 className="modal-title">{editMode ? 'Edit Faculty' : 'Add New Faculty'}</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={handleCloseModal}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body" style={{ maxHeight: 'calc(90vh - 200px)', overflowY: 'auto' }}>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Faculty ID {editMode ? '' : '(Auto-generated)'}</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                name="faculty_id" 
                                                value={formData.faculty_id || 'Auto-generated on save'} 
                                                onChange={handleInputChange} 
                                                readOnly={!editMode}
                                                style={{ backgroundColor: editMode ? 'white' : '#e9ecef' }}
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Email *</label>
                                            <input type="email" className="form-control" name="email" value={formData.email} onChange={handleInputChange} required />
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">First Name *</label>
                                            <input type="text" className="form-control" name="first_name" value={formData.first_name} onChange={handleInputChange} required />
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">Middle Name</label>
                                            <input type="text" className="form-control" name="middle_name" value={formData.middle_name} onChange={handleInputChange} />
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">Last Name *</label>
                                            <input type="text" className="form-control" name="last_name" value={formData.last_name} onChange={handleInputChange} required />
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Gender</label>
                                            <select className="form-select" name="gender" value={formData.gender} onChange={handleInputChange}>
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Prefer not to say">Prefer not to say</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Date of Birth</label>
                                            <input type="date" className="form-control" name="date_of_birth" value={formData.date_of_birth} onChange={handleInputChange} />
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Contact Number</label>
                                            <input type="text" className="form-control" name="contact_number" value={formData.contact_number} onChange={handleInputChange} />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Status</label>
                                            <select className="form-select" name="status" value={formData.status} onChange={handleInputChange}>
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-12 mb-3">
                                            <label className="form-label">Address Line</label>
                                            <input type="text" className="form-control" name="address_line" value={formData.address_line} onChange={handleInputChange} />
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">City</label>
                                            <input type="text" className="form-control" name="city" value={formData.city} onChange={handleInputChange} />
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">Province</label>
                                            <input type="text" className="form-control" name="province" value={formData.province} onChange={handleInputChange} />
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">Zip Code</label>
                                            <input type="text" className="form-control" name="zip_code" value={formData.zip_code} onChange={handleInputChange} />
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Department *</label>
                                            <select className="form-select" name="department_id" value={formData.department_id} onChange={handleInputChange} required>
                                                <option value="">Select Department</option>
                                                {departments.map(dept => (
                                                    <option key={dept.id} value={dept.id}>{dept.department_name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Specialization</label>
                                            <input type="text" className="form-control" name="specialization" value={formData.specialization} onChange={handleInputChange} />
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-12 mb-3">
                                            <label className="form-label">Rank</label>
                                            <input type="text" className="form-control" name="rank" value={formData.rank} onChange={handleInputChange} placeholder="e.g., Professor, Associate Professor, Assistant Professor" />
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                                    <button type="submit" className="btn" style={{ backgroundColor: '#6f4c9a', color: 'white' }}>
                                        {editMode ? 'Update Faculty' : 'Add Faculty'}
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

export default FacultiesListFigma;
