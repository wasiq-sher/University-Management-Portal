import React, { useState, useContext } from 'react';
import { UniversityContext } from '../context/UniversityContext';
import { Link } from 'react-router-dom';
import { UserPlus, Users, BookOpen, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

const Enroll = () => {
  const { students, courses, enrollStudent } = useContext(UniversityContext);

  // Form Select States
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  
  // Validation feedback state
  const [validationMessage, setValidationMessage] = useState({ text: '', type: '' });

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationMessage({ text: '', type: '' });

    if (!selectedStudent) {
      setValidationMessage({ text: 'Please select a student from the directory.', type: 'error' });
      return;
    }

    if (!selectedCourse) {
      setValidationMessage({ text: 'Please select an academic course from the catalog.', type: 'error' });
      return;
    }

    // Call enrollStudent from context (returns true if successful, false if duplicate/error)
    const success = enrollStudent(selectedStudent, selectedCourse);
    
    if (success) {
      const studentObj = students.find((s) => s.id === selectedStudent);
      const courseObj = courses.find((c) => c.id === selectedCourse);
      
      setValidationMessage({
        text: `Success! "${studentObj?.name}" is now enrolled in "${courseObj?.name}" (${courseObj?.code}).`,
        type: 'success'
      });
      
      // Reset form dropdowns
      setSelectedStudent('');
      setSelectedCourse('');
    }
  };

  const hasNoData = students.length === 0 || courses.length === 0;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      {/* Page Title */}
      <div className="page-header" style={{ borderLeftColor: 'var(--success)', textAlign: 'center', paddingLeft: 0 }}>
        <h1>Course Enrollment Portal</h1>
        <p>Enroll active students in courses and configure study plans.</p>
      </div>

      <div className="form-card" style={{ marginTop: '2.5rem', boxShadow: 'var(--shadow-premium)' }}>
        <h2 className="form-title" style={{ color: 'var(--success)', borderBottomColor: 'var(--success-light)' }}>
          <UserPlus size={20} />
          Create New Course Registration
        </h2>

        {hasNoData ? (
          // Warning panel if either database is empty
          <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--danger-light)', border: '1px dashed rgba(220,38,38,0.2)' }}>
            <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--danger)', marginBottom: '1rem' }}>
              <AlertTriangle size={24} style={{ flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1rem', color: 'var(--danger)', fontWeight: 700 }}>Missing Prerequisites</h3>
                <p style={{ fontSize: '0.88rem', marginTop: '0.25rem', lineHeight: '1.4' }}>
                  Before enrolling students in courses, you must make sure that you have registered both students and courses in the system.
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {students.length === 0 && (
                <Link to="/students" className="btn btn-secondary btn-small" style={{ justifyContent: 'space-between' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={14} /> Add Students
                  </span>
                  <ArrowRight size={12} />
                </Link>
              )}
              {courses.length === 0 && (
                <Link to="/courses" className="btn btn-secondary btn-small" style={{ justifyContent: 'space-between' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BookOpen size={14} /> Add Courses
                  </span>
                  <ArrowRight size={12} />
                </Link>
              )}
            </div>
          </div>
        ) : (
          // Main Form
          <form onSubmit={handleSubmit}>
            {/* Student Dropdown select */}
            <div className="form-group">
              <label className="form-label" htmlFor="enroll-student">
                Select Student
              </label>
              <select
                id="enroll-student"
                value={selectedStudent}
                onChange={(e) => {
                  setSelectedStudent(e.target.value);
                  setValidationMessage({ text: '', type: '' });
                }}
                className="form-input"
              >
                <option value="">Choose a student from the list...</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.id}) — {s.department}
                  </option>
                ))}
              </select>
            </div>

            {/* Course Dropdown select */}
            <div className="form-group" style={{ marginBottom: '1.75rem' }}>
              <label className="form-label" htmlFor="enroll-course">
                Select Course
              </label>
              <select
                id="enroll-course"
                value={selectedCourse}
                onChange={(e) => {
                  setSelectedCourse(e.target.value);
                  setValidationMessage({ text: '', type: '' });
                }}
                className="form-input"
              >
                <option value="">Choose a course from the list...</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.code}) — {c.credits} Credits
                  </option>
                ))}
              </select>
            </div>

            {/* Inline validation messages */}
            {validationMessage.text && (
              <div 
                style={{ 
                  padding: '0.75rem 1rem', 
                  borderRadius: 'var(--radius-md)', 
                  marginBottom: '1.25rem',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backgroundColor: validationMessage.type === 'success' ? 'var(--success-light)' : 'var(--danger-light)',
                  color: validationMessage.type === 'success' ? 'var(--success)' : 'var(--danger)',
                  border: `1px solid ${validationMessage.type === 'success' ? 'rgba(5,150,105,0.15)' : 'rgba(220,38,38,0.15)'}`
                }}
              >
                {validationMessage.type === 'success' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
                <span>{validationMessage.text}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-full" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
              <UserPlus size={18} />
              Enroll Student in Course
            </button>
          </form>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
        <Link to="/enrollments" style={{ fontSize: '0.9rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
          <span>View all current enrollments</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default Enroll;
