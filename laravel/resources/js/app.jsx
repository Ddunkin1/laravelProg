import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/DashboardNew';
import StudentsListFigma from './components/StudentsListFigma';
import FacultiesListFigma from './components/FacultiesListFigma';
import ArchivedStudents from './components/ArchivedStudents';
import ArchivedFaculties from './components/ArchivedFaculties';
import MyProfile from './components/MyProfile';
import Settings from './components/Settings';
import Help from './components/Help';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }>
                    <Route index element={<Dashboard />} />
                    <Route path="students" element={<StudentsListFigma />} />
                    <Route path="faculties" element={<FacultiesListFigma />} />
                    <Route path="students/archived" element={<ArchivedStudents />} />
                    <Route path="faculties/archived" element={<ArchivedFaculties />} />
                    <Route path="profile" element={<MyProfile />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="help" element={<Help />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
