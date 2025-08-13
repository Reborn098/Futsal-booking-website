import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="logo">Futsal Booking</div>
      <nav className="nav">
        <Link className={location.pathname === '/' ? 'active' : ''} to="/">Home</Link>
        <Link className={location.pathname === '/login' ? 'active' : ''} to="/login">Login</Link>
        <Link className={location.pathname === '/about' ? 'active' : ''} to="/about">About Us</Link>
        <Link className={location.pathname === '/contact' ? 'active' : ''} to="/contact">Contact Us</Link>
      </nav>
    </header>
  );
};

export default Header;
