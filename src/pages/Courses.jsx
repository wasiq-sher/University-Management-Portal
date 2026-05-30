import React, { useState, useContext } from 'react';
import { UniversityContext } from '../context/UniversityContext';
import CourseCard from '../components/CourseCard';
import { BookOpen, PlusCircle, AlertCircle, BookX, BookCheck } from 'lucide-react';

const Courses = () => {
  const { courses, addCourse, deleteCourse } = useContext(UniversityContext);

  // Local state for the Course Registration Form
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    credits: ''
  });

  // Local state for validation errors
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Strict Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Course name is required.';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'Course code is required.';
    }

    const creditsVal = parseInt(formData.credits, 10);
    if (!formData.credits) {
      newErrors.credits = 'Credit hours are required.';
    } else if (isNaN(creditsVal) || creditsVal <= 0) {
      newErrors.credits = 'Credit hours must be a positive number greater than 0.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Call addCourse from context
    addCourse(formData);

    // Reset Form Fields
    setFormData({
      name: '',
      code: '',
      credits: ''
    });
    setErrors({});
  };

  return (
    <div>
      {/* Page Title */}
      <div className="page-header">
        <h1>Courses Catalog</h1>
        <p>Register new academic classes and manage the university curriculum catalog.</p>
      </div>

      <div className="grid-2col">
        {/* Left Side: Add Course Form */}
        <div>
          <div className="form-card">
            <h2 className="form-title" style={{ color: 'var(--accent)' }}>
              <PlusCircle size={20} />
              Register New Course
            </h2>

            <form onSubmit={handleSubmit} noValidate>
              {/* Course Name field */}
              <div className="form-group">
                <label className="form-label" htmlFor="course-name">
                  Course Name
                </label>
                <input
                  type="text"
                  id="course-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Introduction to Physics"
                  className="form-input"
                  style={errors.name ? { borderColor: 'var(--danger)', backgroundColor: 'var(--danger-light)' } : {}}
                />
                {errors.name && (
                  <span className="form-error">
                    <AlertCircle size={14} />
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Course Code field */}
              <div className="form-group">
                <label className="form-label" htmlFor="course-code">
                  Course Code
                </label>
                <input
                  type="text"
                  id="course-code"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="e.g. PHYS101"
                  className="form-input"
                  style={errors.code ? { borderColor: 'var(--danger)', backgroundColor: 'var(--danger-light)' } : {}}
                />
                {errors.code && (
                  <span className="form-error">
                    <AlertCircle size={14} />
                    {errors.code}
                  </span>
                )}
              </div>

              {/* Credit Hours field */}
              <div className="form-group">
                <label className="form-label" htmlFor="course-credits">
                  Credit Hours
                </label>
                <input
                  type="number"
                  id="course-credits"
                  name="credits"
                  value={formData.credits}
                  onChange={handleChange}
                  placeholder="e.g. 4"
                  min="1"
                  className="form-input"
                  style={errors.credits ? { borderColor: 'var(--danger)', backgroundColor: 'var(--danger-light)' } : {}}
                />
                {errors.credits && (
                  <span className="form-error">
                    <AlertCircle size={14} />
                    {errors.credits}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-full" style={{ backgroundColor: 'var(--accent)', color: 'white', marginTop: '0.75rem' }}>
                <BookCheck size={18} />
                Register Course
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Course Grid */}
        <div>
          {courses.length > 0 ? (
            <div className="grid-cards">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onDelete={deleteCourse}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <BookX size={48} className="empty-state-icon" />
              <h3 className="empty-state-title">No Courses Available</h3>
              <p className="empty-state-text">
                There are currently no courses registered in the system. Use the registration form on the left to add your first course catalog item!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Courses;
