import React, { useState, useEffect } from 'react';
import api from '../api/axios';

function StudentsListFigma() {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentStudent, setCurrentStudent] = useState(null);
    const [filterDepartment, setFilterDepartment] = useState('');
    const [filterYearLevel, setFilterYearLevel] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        student_id: '',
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
        course_id: '',
        year_level: '',
        status: 'Active'
    });

    useEffect(() => {
        fetchStudents();
        fetchDepartments();
        fetchCourses();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await api.get('/students');
            setStudents(response.data);
            setFilteredStudents(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching students:', error);
            setLoading(false);
        }
    };

    // Filter students when filters change
    useEffect(() => {
        let filtered = students;

        if (filterDepartment) {
            filtered = filtered.filter(s => s.department_id == filterDepartment);
        }

        if (filterYearLevel) {
            filtered = filtered.filter(s => s.year_level === filterYearLevel);
        }

        if (searchTerm) {
            filtered = filtered.filter(s => 
                `${s.first_name} ${s.middle_name} ${s.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                s.student_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                s.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredStudents(filtered);
    }, [filterDepartment, filterYearLevel, searchTerm, students]);

    const fetchDepartments = async () => {
        try {
            const response = await api.get('/departments');
            setDepartments(response.data);
        } catch (error) {
            console.error('Error fetching departments:', error);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to archive this student?')) {
            try {
                await api.delete(`/students/${id}`);
                fetchStudents();
            } catch (error) {
                console.error('Error deleting student:', error);
                alert('Failed to archive student');
            }
        }
    };

    const handleOpenModal = (student = null) => {
        if (student) {
            setEditMode(true);
            setCurrentStudent(student);
            setFormData({
                student_id: student.student_id || '',
                first_name: student.first_name || '',
                middle_name: student.middle_name || '',
                last_name: student.last_name || '',
                gender: student.gender || '',
                date_of_birth: student.date_of_birth || '',
                contact_number: student.contact_number || '',
                email: student.email || '',
                address_line: student.address_line || '',
                city: student.city || '',
                province: student.province || '',
                zip_code: student.zip_code || '',
                department_id: student.department_id || '',
                course_id: student.course_id || '',
                year_level: student.year_level || '',
                status: student.status || 'Active'
            });
        } else {
            setEditMode(false);
            setCurrentStudent(null);
            setFormData({
                student_id: '',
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
                course_id: '',
                year_level: '',
                status: 'Active'
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditMode(false);
        setCurrentStudent(null);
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
                await api.put(`/students/${currentStudent.id}`, formData);
                alert('Student updated successfully!');
            } else {
                await api.post('/students', formData);
                alert('Student added successfully!');
            }
            handleCloseModal();
            fetchStudents();
        } catch (error) {
            console.error('Error saving student:', error);
            alert(error.response?.data?.message || 'Failed to save student');
        }
    };

    if (loading) return <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;

    return (
        <div className="container-fluid" style={{ backgroundColor: '#faf8fc', minHeight: '100vh', padding: '2rem' }}>
            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h3 fw-bold mb-1" style={{ color: '#140d1b' }}>Students</h1>
                    <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>Manage student records and information</p>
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
                    <span>Add Student</span>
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
                        <div className="col-md-4">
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
                        <div className="col-md-4">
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
                        <div className="col-md-4">
                            <label className="form-label fw-bold mb-2" style={{ fontSize: '0.875rem', color: '#140d1b' }}>Filter by Year Level</label>
                            <select 
                                className="form-select"
                                value={filterYearLevel}
                                onChange={(e) => setFilterYearLevel(e.target.value)}
                                style={{
                                    border: '1px solid #dacfe7',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    fontSize: '0.875rem'
                                }}
                            >
                                <option value="">All Year Levels</option>
                                <option value="1st Year">1st Year</option>
                                <option value="2nd Year">2nd Year</option>
                                <option value="3rd Year">3rd Year</option>
                                <option value="4th Year">4th Year</option>
                            </select>
                        </div>
                    </div>
                    {(filterDepartment || filterYearLevel || searchTerm) && (
                        <div className="mt-3 pt-3" style={{ borderTop: '1px solid #e5e7eb' }}>
                            <div className="d-flex justify-content-between align-items-center">
                                <small style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                                    Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students
                                </small>
                                <button 
                                    className="btn btn-sm" 
                                    onClick={() => { setFilterDepartment(''); setFilterYearLevel(''); setSearchTerm(''); }}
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
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Student ID</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '1px solid #e5e7eb'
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
                                }}>Course</th>
                                <th scope="col" style={{ 
                                    padding: '1rem 1.5rem', 
                                    fontSize: '0.75rem', 
                                    fontWeight: '600', 
                                    color: '#6b7280',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    borderBottom: '2px solid #e5e7eb',
                                    borderRight: '1px solid #f3f4f6'
                                }}>Year Level</th>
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
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan="10" className="text-center py-5" style={{ color: '#9ca3af' }}>
                                        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📚</div>
                                        <div style={{ fontSize: '0.875rem', fontWeight: '500' }}>No students found</div>
                                        <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Try adjusting your filters</div>
                                    </td>
                                </tr>
                            ) : (
                                filteredStudents.map((student, index) => (
                                    <tr key={student.id} style={{ 
                                        borderBottom: index !== filteredStudents.length - 1 ? '1px solid #f3f4f6' : 'none'
                                    }}>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#6366f1',
                                            fontWeight: '500',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{student.student_id}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#111827',
                                            fontWeight: '500',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{`${student.first_name} ${student.middle_name ? student.middle_name + ' ' : ''}${student.last_name}`}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{student.date_of_birth ? new Date(student.date_of_birth).toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' }) : 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{student.gender || 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#6b7280',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{student.email}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{student.department?.department_name || 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{student.course?.course_name || 'N/A'}</td>
                                        <td style={{ 
                                            padding: '1rem 1.5rem', 
                                            fontSize: '0.875rem', 
                                            color: '#374151',
                                            borderRight: '1px solid #f3f4f6'
                                        }}>{student.year_level || 'N/A'}</td>
                                        <td style={{ padding: '1rem 1.5rem', borderRight: '1px solid #f3f4f6' }}>
                                            <span style={{
                                                display: 'inline-block',
                                                padding: '0.25rem 0.75rem',
                                                fontSize: '0.75rem',
                                                fontWeight: '600',
                                                borderRadius: '9999px',
                                                backgroundColor: student.status === 'Active' ? '#10b981' : '#6b7280',
                                                color: 'white'
                                            }}>
                                                {student.status}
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
                                                    onClick={() => handleOpenModal(student)}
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
                                                    onClick={() => handleDelete(student.id)}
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
                                <h5 className="modal-title">{editMode ? 'Edit Student' : 'Add New Student'}</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={handleCloseModal}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body" style={{ maxHeight: 'calc(90vh - 200px)', overflowY: 'auto' }}>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Student ID {editMode ? '' : '(Auto-generated)'}</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                name="student_id" 
                                                value={formData.student_id || 'Auto-generated on save'} 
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
                                            <label className="form-label">Course *</label>
                                            <select className="form-select" name="course_id" value={formData.course_id} onChange={handleInputChange} required>
                                                <option value="">Select Course</option>
                                                {courses.map(course => (
                                                    <option key={course.id} value={course.id}>{course.course_name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Year Level</label>
                                            <select className="form-select" name="year_level" value={formData.year_level} onChange={handleInputChange}>
                                                <option value="">Select Year Level</option>
                                                <option value="1st Year">1st Year</option>
                                                <option value="2nd Year">2nd Year</option>
                                                <option value="3rd Year">3rd Year</option>
                                                <option value="4th Year">4th Year</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                                    <button type="submit" className="btn" style={{ backgroundColor: '#6f4c9a', color: 'white' }}>
                                        {editMode ? 'Update Student' : 'Add Student'}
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

export default StudentsListFigma;
