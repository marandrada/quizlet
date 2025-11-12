# Quizlet App – React + Vite + Tailwind

This is a sample project built with **React**, **Vite**, **Tailwind CSS** and **motion**, implementing an **interactive Quizlet**.

---

## Technologies Used

- **React** – Library for building interactive interfaces.
- **Vite** – Fast development and build tool.
- **Tailwind CSS** – Utility-first CSS framework for clean and modern styling.
- **Motion** – Library for animations in React, based on Framer Motion, enabling easy and efficient creation of transitions and visual effects.
- **ESLint** – Linter configured to keep code consistent and free of common errors.

---

## Installation and Running

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   The project will be available at:
   ```
   http://localhost:5173
   ```

---

## Production Build

To generate optimized files ready for production:

```bash
npm run build
```

The resulting files will be in the `dist/` folder, ready to be deployed to any static server.

---

## Basic Project Structure

```
src/
├── components/             # Components folder
├── lib/
│   └── questions.js        # File with questions and answers
├── main.jsx                # App entry point
└── assets/                 # Static resources (images, icons, etc.)
```

---

## Available Scripts

| Command           | Description                                              |
|-------------------|----------------------------------------------------------|
| `npm run dev`     | Starts the development server                            |
| `npm run build`   | Creates the production build                             |
| `npm run preview` | Previews the production build on a local server          |
| `npm run lint`    | Runs ESLint to check the code                            |

---
