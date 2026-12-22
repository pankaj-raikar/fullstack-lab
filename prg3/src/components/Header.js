import React, { Component } from 'react';

class Header extends Component {
  render() {
    const { name, address, phone, email } = this.props;
    return (
      <div className="header">
        <h1>Resume Details</h1>
        <div className="info-box">
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Address:</strong> {address}</p>
          <p><strong>Phone No:</strong> {phone}</p>
          <p><strong>Email ID:</strong> {email}</p>
        </div>
      </div>
    );
  }
}

export default Header;
