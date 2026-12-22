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

## Viva Questions & Answers

1. **What is a controlled component in React?**
   A form input whose value is controlled by React state (`value={this.state.name}` and updated via `onChange`), making React the single source of truth.

2. **What is a Regular Expression (RegEx)?**
   A pattern used to match, search, or validate text strings (e.g., email format or password strength).

3. **What does `^` and `$` mean in a RegEx?**
   `^` matches the start of the string and `$` matches the end, ensuring the entire input matches the pattern.

4. **What does `[e.target.name]: e.target.value` do?**
   It uses a computed property name so one `handleChange` function can update any input field's corresponding state key dynamically.

5. **What does the `test()` method do on a RegEx?**
   `regex.test(string)` returns `true` if the string matches the pattern, and `false` otherwise.

6. **Why do we put `noValidate` on the `<form>` tag?**
   It disables the browser's built-in HTML5 validation popups so our custom React RegEx validation messages are shown instead.

