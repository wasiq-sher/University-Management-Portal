import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UniversityContext } from '../context/UniversityContext';
import { Users, BookOpen, UserPlus, ClipboardList, GraduationCap, Award, ChevronRight } from 'lucide-react';

const Home = () => {
  const { students, courses, enrollments } = useContext(UniversityContext);

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Capital University Of Science and Technology Course & Enrollment Registry</p>
      </div>

      {/* Hero Welcome Banner */}
      <div className="hero-banner">
        <span className="hero-badge">Capital University Of Science and Technology</span>
        <h2>Welcome to the Administration Portal</h2>
        <p>
          Manage student profiles, catalog academic courses, and enroll learners in departments. All registry data is securely saved on your browser local workspace.
        </p>
        <div className="quick-links">
          <Link to="/enroll" className="btn btn-primary" style={{ backgroundColor: 'var(--accent)', color: 'white' }}>
            <UserPlus size={18} />
            Quick Enroll
          </Link>
          <Link to="/students" className="btn btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
            <span>Add Student</span>
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>

      {/* Statistics Dashboard Cards */}
      <div className="stats-grid">
        <div className="stats-card students">
          <div className="stats-icon-wrapper">
            <Users size={28} />
          </div>
          <div className="stats-info">
            <span className="stats-label">Registered Students</span>
            <span className="stats-value">{students.length}</span>
          </div>
        </div>

        <div className="stats-card courses">
          <div className="stats-icon-wrapper">
            <BookOpen size={28} />
          </div>
          <div className="stats-info">
            <span className="stats-label">Active Courses</span>
            <span className="stats-value">{courses.length}</span>
          </div>
        </div>

        <div className="stats-card enrollments">
          <div className="stats-icon-wrapper">
            <Award size={28} />
          </div>
          <div className="stats-info">
            <span className="stats-label">Total Enrollments</span>
            <span className="stats-value">{enrollments.length}</span>
          </div>
        </div>
      </div>

      {/* Quick Navigation Panels */}
      <div style={{ marginTop: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <GraduationCap style={{ color: 'var(--primary)' }} />
          Administrative Tools
        </h2>
        <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          <div className="card" style={{ padding: '1.5rem', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Student Management</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Register new students, review departmental lists, search entries, or access complete academic dossiers.
              </p>
            </div>
            <Link to="/students" className="btn btn-secondary btn-small" style={{ marginTop: '1.25rem' }}>
              Open Students Directory
            </Link>
          </div>

          <div className="card" style={{ padding: '1.5rem', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Course Catalog</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Establish course parameters, assign credit weights, input codes, and view the entire curricula inventory.
              </p>
            </div>
            <Link to="/courses" className="btn btn-secondary btn-small" style={{ marginTop: '1.25rem' }}>
              Open Course Catalog
            </Link>
          </div>

          <div className="card" style={{ padding: '1.5rem', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Enrollment Registry</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Review active enrollments in a structured table and perform registration changes.
              </p>
            </div>
            <Link to="/enrollments" className="btn btn-secondary btn-small" style={{ marginTop: '1.25rem' }}>
              Open Registry Table
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
