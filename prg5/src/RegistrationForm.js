import React, { Component } from "react";

class RegistrationForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      errors: {}
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  validate = () => {
    const errors = {};
    const { name, email, password } = this.state;

    // Name: at least 3 letters/spaces
    if (!/^[A-Za-z\s]{3,}$/.test(name)) {
      errors.name = "Name must be at least 3 letters.";
    }

    // Email: basic valid email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Enter a valid email address.";
    }

    // Password: min 6 chars, at least 1 letter and 1 number
    if (!/^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(password)) {
      errors.password = "Password must be 6+ chars with letters and numbers.";
    }

    this.setState({ errors });
    return Object.keys(errors).length === 0;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.validate()) {
      alert(`Registered successfully: ${this.state.name}`);
      this.setState({ name: "", email: "", password: "", errors: {} });
    }
  };

  render() {
    const { name, email, password, errors } = this.state;
    return (
      <div>
        <h2>Registration form for USER Input:</h2>
        <form onSubmit={this.handleSubmit} noValidate>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={name}
            onChange={this.handleChange}
          />{" "}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
          />{" "}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={this.handleChange}
          />{" "}
          <button type="submit">Register</button>
        </form>

        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
      </div>
    );
  }
}

export default RegistrationForm;
