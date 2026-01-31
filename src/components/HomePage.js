import React from "react";
import "./HomePage.css"; // Optional: For custom styles

const HomePage = () => {
  return (
    <div className="homepage">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to the Internship and Training Platform</h1>
          <p>Your gateway to internships, training programs, and career growth.</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <h3>Industry Experts</h3>
            <p>Learn from the best professionals in the field.</p>
          </div>
          <div className="feature-card">
            <h3>Hands-on Training</h3>
            <p>Real-world experience with practical training modules.</p>
          </div>
          <div className="feature-card">
            <h3>Networking Opportunities</h3>
            <p>Build valuable connections with industry leaders and peers.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;