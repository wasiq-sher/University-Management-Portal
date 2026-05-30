import React, { useContext, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { UniversityContext } from './context/UniversityContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Enroll from './pages/Enroll';
import Enrollments from './pages/Enrollments';
import StudentDetail from './pages/StudentDetail';
import { X, CheckCircle, AlertTriangle } from 'lucide-react';

// Sub-component for auto-hiding Toast Notifications
const ToastNotification = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500); // Auto close after 4.5 seconds
    
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div className={`toast ${toast.type}`}>
      {toast.type === 'success' ? (
        <CheckCircle size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />
      ) : (
        <AlertTriangle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
      )}
      <span className="toast-message">{toast.message}</span>
      <button onClick={onClose} className="toast-close" aria-label="Close Notification">
        <X size={14} />
      </button>
    </div>
  );
};

function App() {
  const { toast, clearToast } = useContext(UniversityContext);

  return (
    <div className="app-container">
      {/* Universal Responsive Navigation Bar */}
      <Navbar />

      {/* Main Pages Content Frame */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/enroll" element={<Enroll />} />
          <Route path="/enrollments" element={<Enrollments />} />
          <Route path="/student/:id" element={<StudentDetail />} />
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }}>
              <h2>Page Not Found</h2>
              <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>
                The page you are trying to view does not exist on this server.
              </p>
              <a href="/" className="btn btn-primary">Return to Dashboard</a>
            </div>
          } />
        </Routes>
      </main>

      {/* Global Animated Toast Notification Portal */}
      {toast && (
        <div className="toast-container">
          <ToastNotification toast={toast} onClose={clearToast} />
        </div>
      )}

      {/* Footer Branding Section */}
      <footer className="footer">
        <div className="footer-logo">CAPITAL UNIVERSITY OF SCIENCE AND TECHNOLOGY</div>
        <div className="footer-subtitle">Registry Portal & System</div>
        <p style={{ marginTop: '1rem', fontSize: '0.78rem', color: '#64748b' }}>
          &copy; {new Date().getFullYear()} Capital University Of Science and Technology Administration. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
