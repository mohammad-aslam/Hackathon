import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import AboutPage from './pages/about';
import ContactPage from './pages/contact';
import ProjectsPage from './pages/project';
import MastersolisServices from './pages/service';
import Blog from './pages/blog';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Navbar from './components/Navbar';
import AdminJobsManagement from './pages/AdminJobsManagement';
import CareersPage from './pages/carrerpage';
import './App.css';

function AppRoutesNavbarPlaceholder() {
  const location = useLocation();
  const hideNavbarOn = ['/login', '/register'];
  const showNavbar = !hideNavbarOn.includes(location.pathname);
  return showNavbar ? <Navbar /> : null;
}

function App() {
  return (
    <Router>
      {/* Navbar hidden on /login and /register */}
      <AppRoutesNavbarPlaceholder />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        {/* Protected routes - require authentication */}
        <Route path="/about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
        <Route path="/services" element={<ProtectedRoute><MastersolisServices /></ProtectedRoute>} />
        <Route path="/projects" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><ContactPage /></ProtectedRoute>} />
        <Route path="/blog" element={<ProtectedRoute><Blog /></ProtectedRoute>} />
        <Route path="/careers" element={<ProtectedRoute><CareersPage /></ProtectedRoute>} />
        {/* Admin-only routes */}
        <Route path="/admin/dashboard" element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        } />
        <Route path="/admin/jobs" element={
          <AdminRoute>
            <AdminJobsManagement />
          </AdminRoute>
        } />
        <Route path="/admin/job-manager" element={
          <AdminRoute>
            <AdminJobsManagement />
          </AdminRoute>
        } />

        {/* Redirect /dashboard to /home for regular users */}
        <Route path="/dashboard" element={<Navigate to="/home" replace />} />
        
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
export default App;