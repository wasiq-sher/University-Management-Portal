import React, { useState } from 'react';
import { BookOpen, Award, Trash2, AlertTriangle, Book } from 'lucide-react';

const CourseCard = ({ course, onDelete }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    onDelete(course.id);
    setShowConfirm(false);
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
  };

  return (
    <>
      <div className="card">
        {/* Header with icon and course code */}
        <div className="card-header">
          <div className="card-avatar" style={{ backgroundColor: '#fffbeb', color: 'var(--accent)' }}>
            <Book size={20} />
          </div>
          <span className="card-badge code">
            {course.code}
          </span>
        </div>

        {/* Course details */}
        <div className="card-body">
          <h3 className="card-title" style={{ fontSize: '1.15rem' }}>{course.name}</h3>
          <span className="card-badge">ID: {course.id}</span>
          
          <div className="card-info-item" style={{ marginTop: '0.5rem' }}>
            <Award size={16} className="text-amber-600" style={{ color: 'var(--accent)' }} />
            <span><strong>{course.credits}</strong> Credit Hours</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="card-actions">
          <button 
            onClick={handleDeleteClick} 
            className="btn btn-danger btn-small btn-full"
          >
            <Trash2 size={14} />
            Delete Course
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
              <h3 className="modal-title">Delete Course</h3>
            </div>
            
            <div className="modal-body">
              <p style={{ marginBottom: '0.75rem' }}>
                Are you sure you want to delete the course <strong>{course.name}</strong> ({course.code})?
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--danger)' }}>
                Warning: Deleting this course will automatically drop all active student enrollments for this class!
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

export default CourseCard;
