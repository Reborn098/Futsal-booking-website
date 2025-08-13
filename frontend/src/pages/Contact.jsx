// src/pages/Contact.jsx
import React from 'react';
import './Contact.css';
import Header from '../components/Header'; // ✅ Include the Header

const Contact = () => {
  return (
    <>
      <Header />
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p>
          We're here to help! Whether you have a question about bookings, payments, or partnerships – feel free to get in touch.
        </p>

        <section className="contact-section">
          <h3>📞 Contact Information</h3>
          <ul>
            <li><strong>Email:</strong> support@futsalbookingsystem.com</li>
            <li><strong>Phone:</strong> +977-9800000000</li>
            <li><strong>Address:</strong> Kathmandu, Nepal</li>
            <li><strong>Working Hours:</strong> 7:00 AM – 10:00 PM (Daily)</li>
          </ul>
        </section>

        <section className="contact-section">
          <h3>📬 Send Us a Message</h3>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </section>
      </div>
    </>
  );
};

export default Contact;
