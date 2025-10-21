import React, { useState, useEffect } from 'react';
import api from '../api/axios';

function ArchivedFaculties() {
    const [faculties, setFaculties] = useState([]);

    useEffect(() => {
        fetchArchivedFaculties();
    }, []);

    const fetchArchivedFaculties = async () => {
        try {
            const response = await api.get('/faculties-archived');
            setFaculties(response.data);
        } catch (error) {
            console.error('Error fetching archived faculties:', error);
        }
    };

    const handleRestore = async (id) => {
        if (window.confirm('Are you sure you want to recover this faculty member? This will restore them to the active list.')) {
            try {
                await api.post(`/faculties/${id}/restore`);
                alert('Faculty member recovered successfully!');
                fetchArchivedFaculties();
            } catch (error) {
                console.error('Error restoring faculty:', error);
                alert('Failed to recover faculty member');
            }
        }
    };

    const handlePermanentDelete = async (id) => {
        if (window.confirm('⚠️ WARNING: Are you sure you want to permanently delete this faculty member? This action cannot be undone!')) {
            try {
                await api.delete(`/faculties/${id}/force-delete`);
                alert('Faculty member permanently deleted');
                fetchArchivedFaculties();
            } catch (error) {
                console.error('Error deleting faculty:', error);
                alert('Failed to delete faculty member');
            }
        }
    };

    return (
        <div className="container-fluid" style={{ backgroundColor: '#faf8fc', minHeight: '100%', padding: '2rem' }}>
            <h1 className="h3 fw-bold mb-4" style={{ color: '#140d1b' }}>Archived Faculties</h1>
            <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th scope="col">Faculty ID</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Department</th>
                                    <th scope="col">Archived Date</th>
                                    <th scope="col" style={{ width: '200px' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {faculties.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4 text-muted">No archived faculties</td>
                                    </tr>
                                ) : (
                                    faculties.map((faculty) => (
                                        <tr key={faculty.id}>
                                            <td>{faculty.faculty_id}</td>
                                            <td>{`${faculty.first_name} ${faculty.middle_name ? faculty.middle_name + ' ' : ''}${faculty.last_name}`}</td>
                                            <td>{faculty.email}</td>
                                            <td>{faculty.department?.department_name || 'N/A'}</td>
                                            <td>{new Date(faculty.deleted_at).toLocaleDateString()}</td>
                                            <td>
                                                <button 
                                                    onClick={() => handleRestore(faculty.id)}
                                                    className="btn btn-sm btn-success me-2"
                                                >
                                                    Recover
                                                </button>
                                                <button 
                                                    onClick={() => handlePermanentDelete(faculty.id)}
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

export default ArchivedFaculties;
