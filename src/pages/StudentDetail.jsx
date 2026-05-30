import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UniversityContext } from '../context/UniversityContext';
import { User, Mail, BookOpen, ChevronLeft, Calendar, Award, Trash2, ShieldAlert, GraduationCap } from 'lucide-react';

const StudentDetail = () => {
  const { id } = useParams();
  const { students, courses, enrollments, unenrollStudent } = useContext(UniversityContext);

  // Find the target student profile
  const student = students.find((s) => s.id === id);

  // If student ID is invalid or student does not exist, handle gracefully
  if (!student) {
    return (
      <div style={{ maxWidth: '600px', margin: '4rem auto', textAlign: 'center' }}>
        <div className="card" style={{ padding: '3rem 2rem', alignItems: 'center', borderColor: 'var(--danger-light)' }}>
          <div className="modal-icon-wrapper" style={{ width: '4.5rem', height: '4.5rem', borderRadius: 'var(--radius-full)', marginBottom: '1rem' }}>
            <ShieldAlert size={36} />
          </div>
          <h2 style={{ color: 'var(--danger)', marginBottom: '0.5rem' }}>Student Profile Not Found</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            We could not find any active student profile associated with ID <strong>"{id}"</strong>. The record may have been deleted.
          </p>
          <Link to="/students" className="btn btn-secondary">
            <ChevronLeft size={16} />
            Back to Students Directory
          </Link>
        </div>
      </div>
    );
  }

  // Filter enrollments for this specific student
  const studentEnrollments = enrollments.filter((e) => e.studentId === student.id);

  // Map enrollments to their full course info to display credits
  const studentCourses = studentEnrollments.map((enrollment) => {
    const courseObj = courses.find((c) => c.id === enrollment.courseId);
    return {
      ...enrollment,
      credits: courseObj ? courseObj.credits : 0
    };
  });

  // Calculate total credit hours
  const totalCredits = studentCourses.reduce((sum, item) => sum + item.credits, 0);

  // Extract initials for large profile avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div>
      {/* Navigation and Title header */}
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/students" style={{ fontSize: '0.9rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.75rem' }}>
          <ChevronLeft size={16} />
          Back to Students Directory
        </Link>
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>Student Dossier</h1>
          <p>Academic profile and class registration dashboard for {student.name}</p>
        </div>
      </div>

      <div className="detail-grid">
        {/* Left Column: Student Profile Details */}
        <div>
          <div className="profile-card" style={{ boxShadow: 'var(--shadow-lg)' }}>
            <div className="profile-avatar-large">
              {getInitials(student.name)}
            </div>
            
            <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-hover)' }}>{student.name}</h2>
            <span className="profile-id">ID: {student.id}</span>
            
            <div className="profile-details">
              <div>
                <span className="profile-meta-label">
                  <User size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                  Department
                </span>
                <div className="profile-meta-value" style={{ marginTop: '0.2rem', color: 'var(--primary)' }}>
                  {student.department}
                </div>
              </div>
              
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
                <span className="profile-meta-label">
                  <Mail size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                  Email Address
                </span>
                <div className="profile-meta-value" style={{ marginTop: '0.2rem', wordBreak: 'break-all' }}>
                  {student.email}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Courses Summary & Active Enrollments List */}
        <div>
          {/* Dashboard Summary Statistics for Credits & Courses */}
          <div className="courses-summary-box">
            <div className="summary-stat-divider">
              <div className="summary-stat-num">{studentEnrollments.length}</div>
              <div className="summary-stat-label">Enrolled Courses</div>
            </div>
            <div>
              <div className="summary-stat-num">{totalCredits}</div>
              <div className="summary-stat-label">Total Credit Hours</div>
            </div>
          </div>

          {/* Active Courses List */}
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={20} />
            Registered Academic Classes
          </h2>

          {studentCourses.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {studentCourses.map((courseEnrollment, idx) => (
                <div 
                  key={`${courseEnrollment.courseId}-${idx}`} 
                  className="card" 
                  style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    padding: '1.25rem',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="card-avatar" style={{ width: '2.5rem', height: '2.5rem', fontSize: '0.9rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                      {courseEnrollment.courseCode}
                    </div>
                    <div>
                      <h4 style={{ color: 'var(--primary-hover)', fontSize: '1.05rem', fontWeight: 700 }}>
                        {courseEnrollment.courseName}
                      </h4>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                          <Award size={12} /> {courseEnrollment.credits} Credits
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                          <Calendar size={12} /> Registered: {courseEnrollment.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => unenrollStudent(student.id, courseEnrollment.courseId)}
                    className="btn btn-danger btn-small"
                    style={{ padding: '0.35rem 0.75rem' }}
                    title="Drop Course"
                  >
                    <Trash2 size={12} />
                    Drop Class
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '3.5rem 1.5rem' }}>
              <GraduationCap size={44} className="empty-state-icon" />
              <h3 className="empty-state-title" style={{ fontSize: '1.1rem' }}>No Active Enrolled Classes</h3>
              <p className="empty-state-text" style={{ fontSize: '0.88rem' }}>
                This student is not currently registered for any courses.
              </p>
              <Link to="/enroll" className="btn btn-primary btn-small" style={{ backgroundColor: 'var(--success)', color: 'white', marginTop: '0.5rem' }}>
                Register Course Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
