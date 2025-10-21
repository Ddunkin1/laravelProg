import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

function DashboardNew() {
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalFaculties: 0,
        archivedStudents: 0,
        archivedFaculties: 0,
        activeStudents: 0,
        activeFaculties: 0,
        totalDepartments: 0,
        totalCourses: 0
    });
    const [students, setStudents] = useState([]);
    const [faculties, setFaculties] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [studentsRes, facultiesRes, archivedStudentsRes, archivedFacultiesRes, departmentsRes, coursesRes] = await Promise.all([
                api.get('/students'),
                api.get('/faculties'),
                api.get('/students-archived'),
                api.get('/faculties-archived'),
                api.get('/departments'),
                api.get('/courses')
            ]);
            
            setStudents(studentsRes.data);
            setFaculties(facultiesRes.data);
            setDepartments(departmentsRes.data);
            setCourses(coursesRes.data);
            
            const activeStudents = studentsRes.data.filter(s => s.status === 'Active').length;
            const activeFaculties = facultiesRes.data.filter(f => f.status === 'Active').length;
            
            setStats({
                totalStudents: studentsRes.data.length,
                totalFaculties: facultiesRes.data.length,
                archivedStudents: archivedStudentsRes.data.length,
                archivedFaculties: archivedFacultiesRes.data.length,
                activeStudents: activeStudents,
                activeFaculties: activeFaculties,
                totalDepartments: departmentsRes.data.length,
                totalCourses: coursesRes.data.length
            });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching stats:', error);
            setLoading(false);
        }
    };

    // Prepare chart data - Real data based on creation dates
    const getEnrollmentTrendData = () => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();
        const last6Months = [];
        const monthYearPairs = [];
        
        // Get last 6 months with year
        for (let i = 5; i >= 0; i--) {
            const date = new Date(currentYear, currentMonth - i, 1);
            const monthIndex = date.getMonth();
            const year = date.getFullYear();
            last6Months.push(months[monthIndex]);
            monthYearPairs.push({ month: monthIndex, year: year });
        }
        
        // Count actual students created in each month
        const studentData = monthYearPairs.map(({ month, year }) => {
            return students.filter(student => {
                if (!student.created_at) return false;
                const createdDate = new Date(student.created_at);
                return createdDate.getMonth() === month && createdDate.getFullYear() === year;
            }).length;
        });
        
        // Count actual faculty created in each month
        const facultyData = monthYearPairs.map(({ month, year }) => {
            return faculties.filter(faculty => {
                if (!faculty.created_at) return false;
                const createdDate = new Date(faculty.created_at);
                return createdDate.getMonth() === month && createdDate.getFullYear() === year;
            }).length;
        });
        
        return {
            labels: last6Months,
            datasets: [
                {
                    label: 'Students Added',
                    data: studentData,
                    backgroundColor: '#6f4c9a',
                    borderColor: '#6f4c9a',
                    borderWidth: 1
                },
                {
                    label: 'Faculty Added',
                    data: facultyData,
                    backgroundColor: '#8b7ab8',
                    borderColor: '#8b7ab8',
                    borderWidth: 1
                }
            ]
        };
    };

    const getDepartmentDistribution = () => {
        const deptCounts = {};
        students.forEach(student => {
            const deptName = student.department?.department_name || 'Unknown';
            deptCounts[deptName] = (deptCounts[deptName] || 0) + 1;
        });
        
        return {
            labels: Object.keys(deptCounts),
            datasets: [{
                label: 'Students per Department',
                data: Object.values(deptCounts),
                backgroundColor: [
                    '#6f4c9a',
                    '#8b7ab8',
                    '#a89cc8',
                    '#c5bed8',
                    '#e2dfe8'
                ],
                borderWidth: 0
            }]
        };
    };

    const getStatusDistribution = () => {
        return {
            labels: ['Active Students', 'Active Faculty', 'Archived Students', 'Archived Faculty'],
            datasets: [{
                data: [stats.activeStudents, stats.activeFaculties, stats.archivedStudents, stats.archivedFaculties],
                backgroundColor: ['#10b981', '#6f4c9a', '#f59e0b', '#ef4444'],
                borderWidth: 0
            }]
        };
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: { size: 12 }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: { precision: 0 }
            }
        }
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: { size: 11 }
                }
            }
        }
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
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h3 fw-bold" style={{ color: '#140d1b' }}>Dashboard Overview</h1>
                <div className="text-muted" style={{ fontSize: '0.9rem' }}>
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="row g-3 mb-4">
                <div className="col-12 col-md-6 col-lg-3">
                    <div className="card h-100" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <p className="text-muted mb-1" style={{ fontSize: '0.85rem' }}>Total Students</p>
                                    <h3 className="fw-bold mb-0" style={{ color: '#6f4c9a' }}>{stats.totalStudents}</h3>
                                    <small className="text-success">✓ {stats.activeStudents} Active</small>
                                </div>
                                <div style={{ fontSize: '2rem' }}>📚</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3">
                    <div className="card h-100" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <p className="text-muted mb-1" style={{ fontSize: '0.85rem' }}>Total Faculty</p>
                                    <h3 className="fw-bold mb-0" style={{ color: '#6f4c9a' }}>{stats.totalFaculties}</h3>
                                    <small className="text-success">✓ {stats.activeFaculties} Active</small>
                                </div>
                                <div style={{ fontSize: '2rem' }}>👨‍🏫</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3">
                    <div className="card h-100" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <p className="text-muted mb-1" style={{ fontSize: '0.85rem' }}>Departments</p>
                                    <h3 className="fw-bold mb-0" style={{ color: '#6f4c9a' }}>{stats.totalDepartments}</h3>
                                    <small className="text-muted">{stats.totalCourses} Courses</small>
                                </div>
                                <div style={{ fontSize: '2rem' }}>🏫</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3">
                    <div className="card h-100" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <p className="text-muted mb-1" style={{ fontSize: '0.85rem' }}>Archived Records</p>
                                    <h3 className="fw-bold mb-0" style={{ color: '#6f4c9a' }}>{stats.archivedStudents + stats.archivedFaculties}</h3>
                                    <small className="text-muted">{stats.archivedStudents}S / {stats.archivedFaculties}F</small>
                                </div>
                                <div style={{ fontSize: '2rem' }}>📦</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Row 1 */}
            <div className="row g-3 mb-4">
                <div className="col-12 col-lg-8">
                    <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <h5 className="fw-bold mb-3" style={{ color: '#140d1b' }}>📊 New Enrollments (Last 6 Months)</h5>
                            <div style={{ height: '300px' }}>
                                <Bar data={getEnrollmentTrendData()} options={chartOptions} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-lg-4">
                    <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <h5 className="fw-bold mb-3" style={{ color: '#140d1b' }}>📊 Status Overview</h5>
                            <div style={{ height: '300px' }}>
                                <Doughnut data={getStatusDistribution()} options={doughnutOptions} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="row g-3 mb-4">
                <div className="col-12">
                    <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <h5 className="fw-bold mb-3" style={{ color: '#140d1b' }}>🎓 Students by Department</h5>
                            <div style={{ height: '300px' }}>
                                <Bar data={getDepartmentDistribution()} options={chartOptions} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="row g-3">
                <div className="col-12">
                    <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            <h5 className="fw-bold mb-3" style={{ color: '#140d1b' }}>🔔 System Overview</h5>
                            <div className="row g-3">
                                <div className="col-md-4">
                                    <div className="d-flex align-items-center p-2">
                                        <div className="me-3" style={{ fontSize: '1.5rem' }}>✅</div>
                                        <div>
                                            <div className="fw-bold" style={{ color: '#10b981' }}>System Active</div>
                                            <small className="text-muted">All services running</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="d-flex align-items-center p-2">
                                        <div className="me-3" style={{ fontSize: '1.5rem' }}>💾</div>
                                        <div>
                                            <div className="fw-bold" style={{ color: '#6f4c9a' }}>Database Connected</div>
                                            <small className="text-muted">{stats.totalStudents + stats.totalFaculties} total records</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="d-flex align-items-center p-2">
                                        <div className="me-3" style={{ fontSize: '1.5rem' }}>🎯</div>
                                        <div>
                                            <div className="fw-bold" style={{ color: '#6f4c9a' }}>Ready to Use</div>
                                            <small className="text-muted">All features available</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardNew;
