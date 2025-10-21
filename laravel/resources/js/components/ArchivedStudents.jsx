import React, { useState, useEffect } from 'react';
import api from '../api/axios';

function ArchivedStudents() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetchArchivedStudents();
    }, []);

    const fetchArchivedStudents = async () => {
        try {
            const response = await api.get('/students-archived');
            setStudents(response.data);
        } catch (error) {
            console.error('Error fetching archived students:', error);
        }
    };

    const handleRestore = async (id) => {
        if (window.confirm('Are you sure you want to recover this student? This will restore the student to the active list.')) {
            try {
                await api.post(`/students/${id}/restore`);
                alert('Student recovered successfully!');
                fetchArchivedStudents();
            } catch (error) {
                console.error('Error restoring student:', error);
                alert('Failed to recover student');
            }
        }
    };

    const handlePermanentDelete = async (id) => {
        if (window.confirm('⚠️ WARNING: Are you sure you want to permanently delete this student? This action cannot be undone!')) {
            try {
                await api.delete(`/students/${id}/force-delete`);
                alert('Student permanently deleted');
                fetchArchivedStudents();
            } catch (error) {
                console.error('Error deleting student:', error);
                alert('Failed to delete student');
            }
        }
    };

    return (
        <div className="container-fluid" style={{ backgroundColor: '#faf8fc', minHeight: '100%', padding: '2rem' }}>
            <h1 className="h3 fw-bold mb-4" style={{ color: '#140d1b' }}>Archived Students</h1>
            <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th scope="col">Student ID</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Department</th>
                                    <th scope="col">Archived Date</th>
                                    <th scope="col" style={{ width: '200px' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4 text-muted">No archived students</td>
                                    </tr>
                                ) : (
                                    students.map((student) => (
                                        <tr key={student.id}>
                                            <td>{student.student_id}</td>
                                            <td>{`${student.first_name} ${student.middle_name ? student.middle_name + ' ' : ''}${student.last_name}`}</td>
                                            <td>{student.email}</td>
                                            <td>{student.department?.department_name || 'N/A'}</td>
                                            <td>{new Date(student.deleted_at).toLocaleDateString()}</td>
                                            <td>
                                                <button 
                                                    onClick={() => handleRestore(student.id)}
                                                    className="btn btn-sm btn-success me-2"
                                                >
                                                    Recover
                                                </button>
                                                <button 
                                                    onClick={() => handlePermanentDelete(student.id)}
                                                    className="btn btn-sm btn-danger"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ArchivedStudents;
