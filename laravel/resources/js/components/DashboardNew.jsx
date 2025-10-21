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

    // Get calendar data for current month
    const getCalendarData = () => {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();
        const today = currentDate.getDate();
        
        // Get first day of month and total days
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        
        // Create calendar grid
        const calendarDays = [];
        
        // Add empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            calendarDays.push(null);
        }
        
        // Add days of the month with counts
        for (let day = 1; day <= daysInMonth; day++) {
            const studentsAdded = students.filter(student => {
                if (!student.created_at) return false;
                const createdDate = new Date(student.created_at);
                return createdDate.getDate() === day && 
                       createdDate.getMonth() === currentMonth && 
                       createdDate.getFullYear() === currentYear;
            }).length;
            
            const facultiesAdded = faculties.filter(faculty => {
                if (!faculty.created_at) return false;
                const createdDate = new Date(faculty.created_at);
                return createdDate.getDate() === day && 
                       createdDate.getMonth() === currentMonth && 
                       createdDate.getFullYear() === currentYear;
            }).length;
            
            calendarDays.push({
                day,
                studentsAdded,
                facultiesAdded,
                isToday: day === today
            });
        }
        
        return {
            monthName: currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
            days: calendarDays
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
                backgroundColor: '#6f4c9a',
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
                <div className="col-12">
                    <div className="card" style={{ border: '1px solid #dacfe7', borderRadius: '12px', backgroundColor: 'white' }}>
                        <div className="card-body">
                            {/* Calendar Header */}
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="fw-bold mb-0" style={{ color: '#140d1b' }}>{getCalendarData().monthName}</h5>
                                <div className="d-flex gap-2">
                                    <div className="d-flex align-items-center">
                                        <div style={{
                                            width: '12px',
                                            height: '12px',
                                            backgroundColor: '#10b981',
                                            borderRadius: '2px',
                                            marginRight: '6px'
                                        }}></div>
                                        <small style={{ fontSize: '0.75rem', color: '#6b7280' }}>Students</small>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <div style={{
                                            width: '12px',
                                            height: '12px',
                                            backgroundColor: '#8b7ab8',
                                            borderRadius: '2px',
                                            marginRight: '6px'
                                        }}></div>
                                        <small style={{ fontSize: '0.75rem', color: '#6b7280' }}>Faculties</small>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Calendar Grid */}
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(7, 1fr)',
                                gap: '1px',
                                backgroundColor: '#e5e7eb',
                                border: '1px solid #e5e7eb'
                            }}>
                                {/* Day Headers */}
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                    <div key={day} style={{
                                        backgroundColor: '#f9fafb',
                                        padding: '0.75rem',
                                        textAlign: 'center',
                                        fontWeight: '600',
                                        fontSize: '0.75rem',
                                        color: '#6b7280',
                                        textTransform: 'uppercase'
                                    }}>
                                        {day}
                                    </div>
                                ))}
                                
                                {/* Calendar Days */}
                                {getCalendarData().days.map((dayData, index) => (
                                    <div key={index} style={{
                                        backgroundColor: 'white',
                                        minHeight: '100px',
                                        padding: '0.5rem',
                                        position: 'relative'
                                    }}>
                                        {dayData ? (
                                            <>
                                                <div style={{
                                                    fontSize: '0.875rem',
                                                    fontWeight: dayData.isToday ? '700' : '500',
                                                    color: dayData.isToday ? '#6f4c9a' : '#374151',
                                                    marginBottom: '0.5rem'
                                                }}>
                                                    {dayData.day}
                                                </div>
                                                
                                                {/* Student Events */}
                                                {dayData.studentsAdded > 0 && (
                                                    <div style={{
                                                        backgroundColor: '#d1fae5',
                                                        border: '1px solid #10b981',
                                                        borderRadius: '4px',
                                                        padding: '4px 6px',
                                                        marginBottom: '4px',
                                                        fontSize: '0.7rem',
                                                        color: '#065f46',
                                                        fontWeight: '500'
                                                    }}>
                                                        {dayData.studentsAdded} Student{dayData.studentsAdded > 1 ? 's' : ''}
                                                    </div>
                                                )}
                                                
                                                {/* Faculty Events */}
                                                {dayData.facultiesAdded > 0 && (
                                                    <div style={{
                                                        backgroundColor: '#ede9fe',
                                                        border: '1px solid #8b7ab8',
                                                        borderRadius: '4px',
                                                        padding: '4px 6px',
                                                        fontSize: '0.7rem',
                                                        color: '#5b21b6',
                                                        fontWeight: '500'
                                                    }}>
                                                        {dayData.facultiesAdded} Facult{dayData.facultiesAdded > 1 ? 'ies' : 'y'}
                                                    </div>
                                                )}
                                                
                                                {/* Today Indicator */}
                                                {dayData.isToday && (
                                                    <div style={{
                                                        position: 'absolute',
                                                        top: '0.5rem',
                                                        right: '0.5rem',
                                                        width: '6px',
                                                        height: '6px',
                                                        backgroundColor: '#6f4c9a',
                                                        borderRadius: '50%'
                                                    }}></div>
                                                )}
                                            </>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="row g-3 mb-4">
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
                <div className="col-12 col-lg-8">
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
