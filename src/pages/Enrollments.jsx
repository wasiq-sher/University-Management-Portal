import React, { useContext } from 'react';
import { UniversityContext } from '../context/UniversityContext';
import EnrollmentTable from '../components/EnrollmentTable';
import { Link } from 'react-router-dom';
import { ClipboardList, PlusCircle, AlertCircle } from 'lucide-react';

const Enrollments = () => {
  const { enrollments, unenrollStudent } = useContext(UniversityContext);

  return (
    <div>
      {/* Page Title */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>Enrollment Registry</h1>
          <p>Display and manage all active student registrations and class enrollments.</p>
        </div>
        
        {enrollments.length > 0 && (
          <Link to="/enroll" className="btn btn-primary" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
            <PlusCircle size={16} />
            New Enrollment
          </Link>
        )}
      </div>

      {/* Enrollments Render Block */}
      {enrollments.length > 0 ? (
        <EnrollmentTable
          enrollments={enrollments}
          onRemove={unenrollStudent}
        />
      ) : (
        <div className="empty-state" style={{ padding: '5rem 2rem' }}>
          <ClipboardList size={56} className="empty-state-icon" style={{ color: 'var(--success)', opacity: 0.6 }} />
          <h3 className="empty-state-title">Registry is Empty</h3>
          <p className="empty-state-text" style={{ marginBottom: '1.25rem' }}>
            No students are currently enrolled in any university courses. Click the button below to register a student in a course!
          </p>
          <Link to="/enroll" className="btn btn-primary">
            <PlusCircle size={18} />
            Open Enrollment Portal
          </Link>
        </div>
      )}
    </div>
  );
};

export default Enrollments;
