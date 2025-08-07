import React from "react";
import "./App.css";

const HomePage = () => {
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
        <header className="header">
          <h1>Welcome to Our Hospital</h1>
        </header>
        <section className="hero-section">
          <img
            src="https://source.unsplash.com/800x400/?hospital"
            alt="Hospital"
          />
          <p>
            We provide the best healthcare services with world-class facilities
            and professional staff. Schedule your appointments and reach out to
            us anytime.
          </p>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
