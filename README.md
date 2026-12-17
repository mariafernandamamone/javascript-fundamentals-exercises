# JavaScript Fundamentals Exercises

A collection of 9 interactive mini-projects built with Vanilla JavaScript (ES6+), HTML5, and Sass (7-1 architecture) to practice core frontend concepts such as DOM manipulation, event handling, form validation, timers, and `localStorage`.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=flat&logo=sass&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

## Live Demo

- **GitHub Pages:** [https://mariafernandamamone.github.io/javascript-fundamentals-exercises/](https://mariafernandamamone.github.io/javascript-fundamentals-exercises/)

## Exercises Overview

1. **Background Color Changer** - Changes the page background to a randomly generated color on click.
2. **Click Counter** - Tracks and updates the total number of button clicks in real time.
3. **Dynamic List** - Adds user-entered items to a list and provides a remove button for each element.
4. **Real-Time Search Filter** - Filters a predefined list dynamically as the user types in the search input.
5. **Simple Calculator** - Performs addition, subtraction, multiplication, and division with input validation and division-by-zero handling.
6. **Timer** - Tracks hours, minutes, and seconds (00:00:00) with Start, Pause, and Reset controls.
7. **Random Password Generator** - Generates random passwords combining letters, numbers, and special characters based on user-defined length (minimum 4).
8. **Word & Character Counter** - Counts words and characters (excluding spaces and line breaks) in real time.
9. **To-Do List with LocalStorage** - Manages tasks with completion checkboxes, persists data with `localStorage`, and includes a button to clear completed tasks.

## Tech Stack & Architecture

- **HTML5** (Multi-page structure)
- **Sass / SCSS** (7-1 architecture with `@use` and `@forward`)
- **Vanilla JavaScript (ES6+)**
- **Vite** (Build tool and dev server)
- **BEM** (Block Element Modifier naming convention)

## Project Structure

```text
javascript-fundamentals-exercises/
├── index.html
├── js-exercise-1-background-color-changer.html
├── js-exercise-2-click-counter.html
├── js-exercise-3-dynamic-list.html
├── js-exercise-4-real-time-search-filter.html
├── js-exercise-5-simple-calculator.html
├── js-exercise-6-timer.html
├── js-exercise-7-password-generator.html
├── js-exercise-8-word-character-counter.html
├── js-exercise-9-todo-list-localstorage.html
├── src/
│   ├── js/
│   │   ├── js-exercise-1-background-color-changer.js
│   │   ├── js-exercise-2-click-counter.js
│   │   ├── js-exercise-3-dynamic-list.js
│   │   ├── js-exercise-4-real-time-search-filter.js
│   │   ├── js-exercise-5-simple-calculator.js
│   │   ├── js-exercise-6-timer.js
│   │   ├── js-exercise-7-password-generator.js
│   │   ├── js-exercise-8-word-character-counter.js
│   │   └── js-exercise-9-todo-list-localstorage.js
│   └── scss/
│       ├── abstracts/
│       ├── base/
│       ├── components/
│       ├── layout/
│       ├── pages/
│       └── main.scss
├── vite.config.js
└── package.json
```

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/mariafernandamamone/javascript-fundamentals-exercises.git
```

2. Navigate to the project folder:

```bash
cd javascript-fundamentals-exercises
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Author

**María Fernanda Mamone**
- GitHub: [https://github.com/mariafernandamamone](https://github.com/mariafernandamamone)
- LinkedIn: [https://www.linkedin.com/in/mfmamone](https://www.linkedin.com/in/mfmamone)
- Telegram: [https://t.me/mfmamone](https://t.me/mfmamone)