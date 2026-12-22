# Program - 3: Resume Builder with React Components & CSS

## Aim

Design a resume of a job aspirant using React components (Classes and Functions) and style it with simple CSS.

## Part 1: Initial Project Setup

1. Create a new React app:

   ```bash
   npx create-react-app resume-builder
   ```

2. Navigate to the project folder:

   ```bash
   cd resume-builder
   ```

3. Start the development server:

   ```bash
   npm start
   ```

   Opens at `http://localhost:3000`.

## Part 2: Implementation Structure

```text
prg3/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js       (Class Component)
│   │   ├── Education.js    (Functional Component)
│   │   └── Experience.js   (Functional Component)
│   ├── App.js
│   ├── Resume.css
│   └── index.js
├── package.json
└── README.md
```

- **`Header.js`** — Class component extending `React.Component` to render personal details via `this.props`.
- **`Education.js`** — Functional component rendering the education table (`id`, `name`, `place`, `education`, `grade`).
- **`Experience.js`** — Functional component rendering work experience entries.
- **`Resume.css`** — Simple CSS styling imported in `App.js`.
- **`App.js`** — Main container passing data as props to each component.

## Viva Questions & Answers

1. **What is the difference between a Class Component and a Functional Component?**
   Class components extend `React.Component`, require a `render()` method, and use `this.props` / `this.state`. Functional components are plain JavaScript functions that accept `props` and use Hooks (like `useState`) for state.

2. **What are `props` in React?**
   Short for "properties," props are read-only inputs passed from a parent component down to a child component.

3. **Why do we use `className` instead of `class` in JSX?**
   `class` is a reserved keyword in JavaScript, so JSX uses `className` to apply CSS classes.

4. **What is component composition?**
   Building a complex UI by combining smaller, reusable child components (`Header`, `Education`, `Experience`) inside a parent component (`App`).

5. **Why is the `key` prop needed when using `.map()`?**
   It helps React uniquely identify each list item so it can efficiently update, add, or remove elements during re-renders.

6. **How is an external CSS file included in a React component?**
   Using an ES module import, e.g., `import './Resume.css';`.

