import React from 'react';
import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import './Resume.css';

function App() {
  const educationData = [
    { id: 1, name: 'National Public School', place: 'Bengaluru', education: '10th', grade: 'A+' },
    { id: 2, name: 'Indian Institute of Science', place: 'Bengaluru', education: 'Under Grad', grade: '9.8' }
  ];

  const experienceData = [
    { role: 'Software Intern', company: 'Tech Corp', duration: '6 months' }
  ];

  return (
    <div className="resume">
      <Header
        name="Prashanth K"
        address="Kengeri"
        phone="1234567890"
        email="prashanthk@rvce.edu.in"
      />
      <Education items={educationData} />
      <Experience items={experienceData} />
    </div>
  );
}

export default App;
