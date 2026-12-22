# Program - 5: React Registration Form with RegEx Validation

## Aim

Design and implement a controlled React form (Class Component) that collects **name**, **email**, and **password**, and validates them using **Regular Expressions**.

## Part 1: Initial Project Setup

1. Create a React app *(fixed `create_react_app` typo from manual)*:

   ```bash
   npx create-react-app react-validation-form
   ```

2. Navigate to the project folder and install dependencies:

   ```bash
   cd react-validation-form && npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

   Opens at `http://localhost:3000`.

## Validation Rules (RegEx)

- **Name:** `/^[A-Za-z\s]{3,}$/` — at least 3 letters/spaces
- **Email:** `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` — valid email format
- **Password:** `/^(?=.*[A-Za-z])(?=.*\d).{6,}$/` — minimum 6 characters with at least one letter and one number

## Structure

```text
prg5/
├── public/
│   └── index.html
├── src/
│   ├── RegistrationForm.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```
