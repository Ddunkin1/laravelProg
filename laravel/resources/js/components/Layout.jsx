import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

function Layout() {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            <Sidebar />
            <main style={{ 
                marginLeft: '280px',
                minHeight: '100vh',
                backgroundColor: '#f8f9fa'
            }}>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
