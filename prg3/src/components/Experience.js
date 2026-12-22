import React from 'react';

function Experience({ items }) {
  return (
    <div className="section">
      <h2>Experience</h2>
      {items.map((job, index) => (
        <div key={index} className="job">
          <p><strong>{job.role}</strong> — {job.company} ({job.duration})</p>
        </div>
      ))}
    </div>
  );
}

export default Experience;
