import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { GraduationCap, Users, BookOpen, UserPlus, ClipboardList, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Styling helper for active NavLinks
  const getLinkClass = ({ isActive }) => 
    `navbar-link ${isActive ? 'active' : ''}`;

  const getMobileLinkClass = ({ isActive }) => 
    `navbar-mobile-link ${isActive ? 'active' : ''}`;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Crest & Logo Link */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <GraduationCap size={32} className="text-white" strokeWidth={2} />
          <div>
            <div className="navbar-logo-text" style={{ fontSize: '1.2rem', lineHeight: '1.1' }}>CUST PORTAL</div>
            <div className="navbar-logo-subtitle" style={{ fontSize: '0.6rem', letterSpacing: '0.05em' }}>Capital University Of Science and Technology</div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="navbar-links">
          <NavLink to="/" className={getLinkClass} end>
            <ClipboardList size={16} />
            Dashboard
          </NavLink>
          <NavLink to="/students" className={getLinkClass}>
            <Users size={16} />
            Students
          </NavLink>
          <NavLink to="/courses" className={getLinkClass}>
            <BookOpen size={16} />
            Courses
          </NavLink>
          <NavLink to="/enroll" className={getLinkClass}>
            <UserPlus size={16} />
            Enroll Student
          </NavLink>
          <NavLink to="/enrollments" className={getLinkClass}>
            <ClipboardList size={16} />
            Enrollments
          </NavLink>
        </div>

        {/* Hamburger Burger Menu Button */}
        <button className="navbar-burger" onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Links Overlay Panel */}
      {isOpen && (
        <div className="navbar-mobile-menu">
          <NavLink to="/" className={getMobileLinkClass} onClick={closeMenu} end>
            <ClipboardList size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/students" className={getMobileLinkClass} onClick={closeMenu}>
            <Users size={18} />
            Students
          </NavLink>
          <NavLink to="/courses" className={getMobileLinkClass} onClick={closeMenu}>
            <BookOpen size={18} />
            Courses
          </NavLink>
          <NavLink to="/enroll" className={getMobileLinkClass} onClick={closeMenu}>
            <UserPlus size={18} />
            Enroll Student
          </NavLink>
          <NavLink to="/enrollments" className={getMobileLinkClass} onClick={closeMenu}>
            <ClipboardList size={18} />
            Enrollments
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
