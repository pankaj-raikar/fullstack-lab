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
