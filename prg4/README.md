# Program - 4: Student Registration Portal (React Class Components, State & Props)

## Aim

Build a student registration portal using React Class Components to demonstrate **component composition**, **state management**, **props**, and the **`componentDidMount` lifecycle method**.

## Part 1: Initial Project Setup

1. Create a React app:

   ```bash
   npx create-react-app student-app
   ```

2. Navigate to the project folder:

   ```bash
   cd student-app
   ```

3. Start the application:

   ```bash
   npm start
   ```

   Opens at `http://localhost:3000`.

## Structure

```text
prg4/
├── public/
│   └── index.html
├── src/
│   ├── Student.js
│   └── index.js
├── package.json
└── README.md
```

## Components in `src/Student.js`

- **`StudentListTable`** — Parent component holding `newStudList` state, loading initial data in `componentDidMount()` (after 5 seconds via `setTimeout`), and passing `CreateStudentAdd` down as a prop.
- **`StudentsTable`** — Renders the table header and maps `studlist` into `StudentRow` elements.
- **`StudentRow`** — Renders a single student row (`slno`, `name`, `usn`, `tmarks`).
- **`StudentAddSubmit`** — Form component calling `this.props.CreateStudentAdd(studli)` on submit.

## Viva Questions & Answers

1. **What is the difference between `state` and `props`?**
   `state` is mutable data managed internally by a component (updated via `this.setState()`). `props` are read-only data passed from a parent to a child.

2. **What does `componentDidMount()` do?**
   It is a lifecycle method that runs automatically **once** after the component is first rendered to the DOM — commonly used to fetch or load initial data.

3. **Why should we use `this.setState()` instead of modifying `this.state` directly?**
   Mutating `this.state` directly does not notify React to re-render the UI; `this.setState()` schedules a state update and re-renders the component.

4. **How does a child component update a parent's state?**
   The parent passes a callback function down to the child as a prop (`CreateStudentAdd`), and the child calls it when an event occurs (form submit).

5. **Why do we bind methods like `this.handleSubmit = this.handleSubmit.bind(this)` in class constructors?**
   In JavaScript classes, `this` is `undefined` inside callbacks unless bound to the component instance (or written as an arrow function).

6. **What is `e.preventDefault()` used for in form submission?**
   It stops the browser's default behavior of reloading the page when a form is submitted.

