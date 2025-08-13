// src/pages/About.jsx
import React from 'react';
import './About.css';
import Header from '../components/Header'; // ✅ Import Header

const About = () => {
  return (
    <>
      <Header /> {/* ✅ Add header */}
      <div className="about-container">
        <h2>About Us</h2>
        <p>
          Welcome to our <strong>Futsal Booking System</strong> – your go-to platform for finding and reserving futsal courts in Kathmandu.
          We make it simple, fast, and hassle-free to book your favorite venue online!
        </p>

        <section className="about-section">
          <h3>🎯 Our Mission</h3>
          <p>
            Our mission is to make futsal accessible and organized for players of all skill levels. Whether you're a casual weekend player or part of a league, we provide a reliable way to find available courts.
          </p>
        </section>

        <section className="about-section">
          <h3>🚀 Key Features</h3>
          <ul>
            <li>🔍 Real-time venue availability</li>
            <li>📅 Easy calendar-based bookings</li>
            <li>💳 Multiple payment options: eSewa, Khalti, Fonepay, Cash</li>
            <li>🧾 Booking history and management dashboard</li>
            <li>📱 Mobile-friendly and responsive design</li>
            <li>🔔 Notifications for bookings and cancellations</li>
          </ul>
        </section>

        <section className="about-section">
          <h3>📬 Contact Us</h3>
          <p>
            Have questions or need support? Reach out to us at:
          </p>
          <ul>
            <li>Email: support@futsalbookingsystem.com</li>
            <li>Phone: +977-9800000000</li>
            <li>Location: Kathmandu, Nepal</li>
          </ul>
        </section>
      </div>
    </>
  );
};

export default About;
