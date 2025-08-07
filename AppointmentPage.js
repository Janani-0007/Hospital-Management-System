import React from "react";
import "./App.css";

const AppointmentPage = () => {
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
        <h1 className="page-title">Book an Appointment</h1>
        <form className="appointment-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="date" required />
          <textarea placeholder="Reason for Visit" required></textarea>
          <button type="submit">Book Appointment</button>
        </form>
        <img
          src="https://source.unsplash.com/800x400/?doctor,clinic"
          alt="Doctor Consultation"
          className="form-image"
        />
      </div>
    </div>
  );
};

export default AppointmentPage;
