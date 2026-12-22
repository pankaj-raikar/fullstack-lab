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
