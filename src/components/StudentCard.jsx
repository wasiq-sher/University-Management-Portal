import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, BookOpen, Trash2, Eye, AlertTriangle } from 'lucide-react';

const StudentCard = ({ student, onDelete }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  // Extract initials for the premium avatar look
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    onDelete(student.id);
    setShowConfirm(false);
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
  };

  return (
    <>
      <div className="card">
        {/* Header containing name and department */}
        <div className="card-header">
          <div className="card-avatar">
            {getInitials(student.name)}
          </div>
          <span className="card-badge department">
            {student.department}
          </span>
        </div>

        {/* Core Student Information */}
        <div className="card-body">
          <h3 className="card-title">{student.name}</h3>
          <span className="card-badge">ID: {student.id}</span>
          
          <div className="card-info-item" style={{ marginTop: '0.5rem' }}>
            <Mail size={16} />
            <span>{student.email}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="card-actions">
          <Link to={`/student/${student.id}`} className="btn btn-secondary btn-small" style={{ flexGrow: 1 }}>
            <Eye size={14} />
            View Details
          </Link>
          <button 
            onClick={handleDeleteClick} 
            className="btn btn-danger btn-small"
            title="Delete Student"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>

      {/* Styled Confirmation Overlay Modal */}
      {showConfirm && (
        <div className="modal-overlay" onClick={handleCancelDelete}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon-wrapper">
                <AlertTriangle size={24} />
              </div>
              <h3 className="modal-title">Delete Student</h3>
            </div>
            
            <div className="modal-body">
              <p style={{ marginBottom: '0.75rem' }}>
                Are you sure you want to delete <strong>{student.name}</strong> (ID: {student.id})?
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--danger)' }}>
                Warning: This action is permanent and will automatically cancel all active course enrollments for this student!
              </p>
            </div>

            <div className="modal-actions">
              <button onClick={handleCancelDelete} className="btn btn-secondary btn-small">
                Cancel
              </button>
              <button onClick={handleConfirmDelete} className="btn btn-danger btn-small" style={{ backgroundColor: 'var(--danger)', color: 'white' }}>
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentCard;
