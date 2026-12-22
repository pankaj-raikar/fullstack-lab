import React from 'react';

function Education({ items }) {
  return (
    <div className="section">
      <h2>Education</h2>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>place</th>
            <th>education</th>
            <th>grade</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.place}</td>
              <td>{item.education}</td>
              <td>{item.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Education;
