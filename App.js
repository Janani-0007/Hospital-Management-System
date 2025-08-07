import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import AppointmentPage from './pages/AppointmentPage';
import TermsPage from './pages/TermsPage';
import Doctors from './pages/Doctors';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';

import './App.css';
import TestimonialsPage from './pages/TestimonialsPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('loggedInUser');
    const registeredUser = localStorage.getItem('registeredUser');

    if (user) setIsLoggedIn(true);
    if (registeredUser) setIsSignedUp(true);
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />
          <Route
            path="/contact"
            element={<ContactPage />}
          />
          <Route
            path="/terms"
            element={<TermsPage />}
          />
          <Route
            path="/doctors"
            element={<Doctors />}
          />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/login"
            element={<LoginPage setIsLoggedIn={setIsLoggedIn} />}
          />
           <Route
            path="/testimonials"
            element={<TestimonialsPage />}
          />
          
          {/* Appointment page logic - check for loggedIn or signedUp */}
          <Route
            path="/appointment"
            element={isLoggedIn || isSignedUp ? <AppointmentPage /> : <Navigate to="/login" />}
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
