import React, { useState } from 'react';
import { Calendar, User, Book, Trash2, AlertTriangle } from 'lucide-react';

const EnrollmentTable = ({ enrollments, onRemove }) => {
  const [confirmState, setConfirmState] = useState(null); // stores { studentId, courseId, studentName, courseName } when active

  const handleRemoveClick = (e, enrollment) => {
    e.preventDefault();
    setConfirmState({
      studentId: enrollment.studentId,
      courseId: enrollment.courseId,
      studentName: enrollment.studentName,
      courseName: enrollment.courseName
    });
  };

  const handleConfirmRemove = () => {
    if (confirmState) {
      onRemove(confirmState.studentId, confirmState.courseId);
      setConfirmState(null);
    }
  };

  const handleCancelRemove = () => {
    setConfirmState(null);
  };

  return (
    <>
      <div className="table-container">
        <div className="table-responsive">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Course Name</th>
                <th>Course Code</th>
                <th>Enrollment Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment, index) => (
                <tr key={`${enrollment.studentId}-${enrollment.courseId}-${index}`}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                      <User size={16} style={{ color: 'var(--primary)' }} />
                      {enrollment.studentName}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginLeft: '1.5rem' }}>
                      ID: {enrollment.studentId}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                      <Book size={16} style={{ color: 'var(--accent)' }} />
                      {enrollment.courseName}
                    </div>
                  </td>
                  <td>
                    <span className="card-badge code" style={{ margin: 0 }}>
                      {enrollment.courseCode}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                      <Calendar size={14} />
                      {enrollment.date}
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      onClick={(e) => handleRemoveClick(e, enrollment)} 
                      className="btn btn-danger btn-small"
                      title="Cancel Enrollment"
                    >
                      <Trash2 size={14} />
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Styled Confirmation Overlay Modal */}
      {confirmState && (
        <div className="modal-overlay" onClick={handleCancelRemove}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon-wrapper">
                <AlertTriangle size={24} />
              </div>
              <h3 className="modal-title">Cancel Enrollment</h3>
            </div>
            
            <div className="modal-body">
              <p style={{ marginBottom: '0.75rem' }}>
                Are you sure you want to drop <strong>{confirmState.studentName}</strong> from the course <strong>{confirmState.courseName}</strong>?
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--danger)' }}>
                This student will no longer be registered in this class, but they can be enrolled again later.
              </p>
            </div>

            <div className="modal-actions">
              <button onClick={handleCancelRemove} className="btn btn-secondary btn-small">
                Keep Enrolled
              </button>
              <button onClick={handleConfirmRemove} className="btn btn-danger btn-small" style={{ backgroundColor: 'var(--danger)', color: 'white' }}>
                Confirm Drop
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EnrollmentTable;
