import React from "react";
import "./App.css";

const ContactPage = () => {
  return (
    <div className="main-container">
      <aside className="sidebar">
        <h2>Hospital</h2>
        <nav>
          <a href="/">Home</a>
          <a href="/appointment">Appointment</a>
          <a href="/contact">Contact</a>
        </nav>
      </aside>
      <div className="content">
        <h1 className="page-title">Contact Us</h1>
        <div className="contact-details">
          <div className="info-box">
            <h3>📍 Address</h3>
            <p>123, MedCare Street, Chennai, India</p>
          </div>
          <div className="info-box">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>
          <div className="info-box">
            <h3>✉️ Email</h3>
            <p>support@hospital.com</p>
          </div>
        </div>
        <div className="map-container">
          <iframe
            title="location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.435507097555!2d144.9560543156549!3d-37.8162189797517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d5df0b1d5ef%3A0xb2e1b360e3b2b30!2sRoyal%20Melbourne%20Hospital!5e0!3m2!1sen!2sin!4v1641303039360!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: "0", borderRadius: "10px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
