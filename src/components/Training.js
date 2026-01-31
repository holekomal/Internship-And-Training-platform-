import React from 'react';
import './Training.css'; // Assuming you have a CSS file for styling

function App() {
  return (
    <div className="App">
      <main className="App-main">
        <div className="training-section">
          <div className="training-title"><h1>Training</h1></div>
          <div className="training-cards">
            <TrainingCard title="Internship" />
            <TrainingCard title="Online Training" />
            <TrainingCard title="Offline Training" />
            <TrainingCard title="Software Development" />
            <TrainingCard title="Courses" />
            <TrainingCard title="Placement" />
          </div>
        </div>
      </main>
    </div>
  );
}

function TrainingCard({ title }) {
  return (
    <div className="training-card">
      <h3>{title}</h3>
      <p>
        Our best training in both basic and advanced software courses makes you shine in the IT industry. We reinforce every candidate who craves to modernize themselves with the technology updates. Undoubtedly, Getin Technologies helps them the right trail to reach their IT Dreams.
      </p>
      <button className="btn-enroll">Enroll Now</button>
    </div>
  );
}

export default App;