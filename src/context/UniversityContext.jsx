import React, { createContext, useState, useEffect } from 'react';

export const UniversityContext = createContext();

export const UniversityProvider = ({ children }) => {
  // Load initial data from localStorage or use defaults
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('university_students');
    return saved ? JSON.parse(saved) : [
      { id: 'STU-1001', name: 'Alice Smith', email: 'alice.smith@university.edu', department: 'Computer Science' },
      { id: 'STU-1002', name: 'Bob Jones', email: 'bob.jones@university.edu', department: 'Electrical Engineering' },
      { id: 'STU-1003', name: 'Charlie Brown', email: 'charlie.brown@university.edu', department: 'Mathematics' }
    ];
  });

  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('university_courses');
    return saved ? JSON.parse(saved) : [
      { id: 'CRS-2001', name: 'Introduction to Computer Science', code: 'CS101', credits: 4 },
      { id: 'CRS-2002', name: 'Calculus I', code: 'MATH151', credits: 4 },
      { id: 'CRS-2003', name: 'Linear Algebra', code: 'MATH220', credits: 3 },
      { id: 'CRS-2004', name: 'Digital Logic Design', code: 'EE210', credits: 4 }
    ];
  });

  const [enrollments, setEnrollments] = useState(() => {
    const saved = localStorage.getItem('university_enrollments');
    return saved ? JSON.parse(saved) : [
      { studentId: 'STU-1001', courseId: 'CRS-2001', studentName: 'Alice Smith', courseName: 'Introduction to Computer Science', courseCode: 'CS101', date: '2026-05-28' },
      { studentId: 'STU-1001', courseId: 'CRS-2002', studentName: 'Alice Smith', courseName: 'Calculus I', courseCode: 'MATH151', date: '2026-05-29' },
      { studentId: 'STU-1002', courseId: 'CRS-2001', studentName: 'Bob Jones', courseName: 'Introduction to Computer Science', courseCode: 'CS101', date: '2026-05-29' }
    ];
  });

  // Global Toast Notification State
  const [toast, setToast] = useState(null);

  // Sync state to localStorage when updated
  useEffect(() => {
    localStorage.setItem('university_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('university_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('university_enrollments', JSON.stringify(enrollments));
  }, [enrollments]);

  // Utility to show toast
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const clearToast = () => {
    setToast(null);
  };

  // Student CRUD
  const addStudent = (studentData) => {
    // Generate next Student ID (e.g. STU-1004)
    const numericIds = students.map(s => {
      const match = s.id.match(/STU-(\d+)/);
      return match ? parseInt(match[1], 10) : 1000;
    });
    const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 1000;
    const nextId = `STU-${maxId + 1}`;

    const newStudent = {
      id: nextId,
      name: studentData.name.trim(),
      email: studentData.email.trim(),
      department: studentData.department.trim()
    };

    setStudents(prev => [...prev, newStudent]);
    triggerToast(`Student "${newStudent.name}" registered successfully with ID ${nextId}!`, 'success');
    return newStudent;
  };

  const deleteStudent = (studentId) => {
    const student = students.find(s => s.id === studentId);
    if (!student) {
      triggerToast('Student not found!', 'error');
      return;
    }

    // Delete Student
    setStudents(prev => prev.filter(s => s.id !== studentId));
    
    // Cascading Delete: Delete enrollments associated with this student
    setEnrollments(prev => prev.filter(e => e.studentId !== studentId));

    triggerToast(`Student "${student.name}" deleted and all their enrollments removed!`, 'success');
  };

  // Course CRUD
  const addCourse = (courseData) => {
    // Generate next Course ID (e.g. CRS-2005)
    const numericIds = courses.map(c => {
      const match = c.id.match(/CRS-(\d+)/);
      return match ? parseInt(match[1], 10) : 2000;
    });
    const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 2000;
    const nextId = `CRS-${maxId + 1}`;

    const newCourse = {
      id: nextId,
      name: courseData.name.trim(),
      code: courseData.code.trim().toUpperCase(),
      credits: parseInt(courseData.credits, 10)
    };

    setCourses(prev => [...prev, newCourse]);
    triggerToast(`Course "${newCourse.name}" (${newCourse.code}) created successfully!`, 'success');
    return newCourse;
  };

  const deleteCourse = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) {
      triggerToast('Course not found!', 'error');
      return;
    }

    // Delete Course
    setCourses(prev => prev.filter(c => c.id !== courseId));

    // Cascading Delete: Delete enrollments associated with this course
    setEnrollments(prev => prev.filter(e => e.courseId !== courseId));

    triggerToast(`Course "${course.name}" deleted and all active enrollments cleared!`, 'success');
  };

  // Enrollments
  const enrollStudent = (studentId, courseId) => {
    // Validations
    if (!studentId || !courseId) {
      triggerToast('Please select both a student and a course!', 'error');
      return false;
    }

    const student = students.find(s => s.id === studentId);
    const course = courses.find(c => c.id === courseId);

    if (!student || !course) {
      triggerToast('Invalid student or course selected!', 'error');
      return false;
    }

    // Duplicate enrollment check
    const isAlreadyEnrolled = enrollments.some(
      e => e.studentId === studentId && e.courseId === courseId
    );

    if (isAlreadyEnrolled) {
      triggerToast(`Student "${student.name}" is already enrolled in "${course.name}"!`, 'error');
      return false;
    }

    const today = new Date().toISOString().split('T')[0];

    const newEnrollment = {
      studentId,
      courseId,
      studentName: student.name,
      courseName: course.name,
      courseCode: course.code,
      date: today
    };

    setEnrollments(prev => [...prev, newEnrollment]);
    triggerToast(`Successfully enrolled "${student.name}" in "${course.name}"!`, 'success');
    return true;
  };

  const unenrollStudent = (studentId, courseId) => {
    const enrollment = enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
    if (!enrollment) {
      triggerToast('Enrollment record not found!', 'error');
      return;
    }

    setEnrollments(prev => prev.filter(e => !(e.studentId === studentId && e.courseId === courseId)));
    triggerToast(`Unenrolled "${enrollment.studentName}" from "${enrollment.courseName}"!`, 'success');
  };

  return (
    <UniversityContext.Provider value={{
      students,
      courses,
      enrollments,
      toast,
      triggerToast,
      clearToast,
      addStudent,
      deleteStudent,
      addCourse,
      deleteCourse,
      enrollStudent,
      unenrollStudent
    }}>
      {children}
    </UniversityContext.Provider>
  );
};
