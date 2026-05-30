import React, { useState, useContext } from 'react';
import { UniversityContext } from '../context/UniversityContext';
import StudentCard from '../components/StudentCard';
import { UserPlus, Search, UserMinus, UserCheck, AlertCircle } from 'lucide-react';

const Students = () => {
  const { students, addStudent, deleteStudent } = useContext(UniversityContext);
  
  // Local state for the Registration Form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: ''
  });
  
  // Local state for validation errors
  const [errors, setErrors] = useState({});
  
  // Local state for search criteria
  const [searchTerm, setSearchTerm] = useState('');

  // Standard Departments for Veritas University
  const departments = [
    'Computer Science',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Mathematics',
    'Physics',
    'Business Administration'
  ];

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
      newErrors.name = 'Full name is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address (e.g. name@domain.com).';
    }

    if (!formData.department) {
      newErrors.department = 'Please select a academic department.';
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

    // Call addStudent from context
    addStudent(formData);

    // Reset Form Fields
    setFormData({
      name: '',
      email: '',
      department: ''
    });
    setErrors({});
  };

  // Filter students based on search term (case-insensitive name check)
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Page Title */}
      <div className="page-header">
        <h1>Students Directory</h1>
        <p>Register new learners and search the active university directory.</p>
      </div>

      <div className="grid-2col">
        {/* Left Side: Add Student Form */}
        <div>
          <div className="form-card">
            <h2 className="form-title" style={{ color: 'var(--primary)' }}>
              <UserPlus size={20} />
              Register New Student
            </h2>
            
            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name field */}
              <div className="form-group">
                <label className="form-label" htmlFor="student-name">
                  Full Name
                </label>
                <input
                  type="text"
                  id="student-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alice Smith"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                  style={errors.name ? { borderColor: 'var(--danger)', backgroundColor: 'var(--danger-light)' } : {}}
                />
                {errors.name && (
                  <span className="form-error">
                    <AlertCircle size={14} />
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email Address field */}
              <div className="form-group">
                <label className="form-label" htmlFor="student-email">
                  Email Address
                </label>
                <input
                  type="email"
                  id="student-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. alice.smith@university.edu"
                  className="form-input"
                  style={errors.email ? { borderColor: 'var(--danger)', backgroundColor: 'var(--danger-light)' } : {}}
                />
                {errors.email && (
                  <span className="form-error">
                    <AlertCircle size={14} />
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Department field */}
              <div className="form-group">
                <label className="form-label" htmlFor="student-department">
                  Department
                </label>
                <select
                  id="student-department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="form-input"
                  style={errors.department ? { borderColor: 'var(--danger)', backgroundColor: 'var(--danger-light)' } : {}}
                >
                  <option value="">Select a department...</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {errors.department && (
                  <span className="form-error">
                    <AlertCircle size={14} />
                    {errors.department}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '0.75rem' }}>
                <UserCheck size={18} />
                Register Student
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Directory List & Search */}
        <div>
          {/* Search bar */}
          <div className="search-container">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search students by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Directory Rendering */}
          {filteredStudents.length > 0 ? (
            <div className="grid-cards">
              {filteredStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onDelete={deleteStudent}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <UserMinus size={48} className="empty-state-icon" />
              <h3 className="empty-state-title">No Students Found</h3>
              <p className="empty-state-text">
                {searchTerm
                  ? `We couldn't find any student matches for "${searchTerm}". Try adjusting your search query.`
                  : 'There are currently no students registered in the system. Use the form on the left to add your first student record!'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;
