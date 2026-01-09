# Experiment 3: Theme Toggle SPA

## Aim

To create a Single Page Application (SPA) using React that switches between light and dark mode.

## Procedure

1. Use state to track theme.
2. Change styles dynamically.

## Overview

This project demonstrates a React-based Single Page Application with dynamic theme switching functionality. The application uses React hooks (`useState` and `useEffect`) to manage theme state and dynamically update styles using CSS variables.

## Features

- ✅ **State Management**: Uses React `useState` hook to track current theme ('light' or 'dark')
- ✅ **Dynamic Style Changes**: CSS variables update automatically based on theme state
- ✅ **Toggle Switch**: Modern toggle switch UI for theme switching
- ✅ **Persistent Theme**: Theme preference saved to localStorage
- ✅ **System Preference**: Automatically detects and applies system theme preference on first load
- ✅ **Smooth Transitions**: CSS transitions for seamless theme changes
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and development server
- **CSS3** - Styling with CSS variables for theme management

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in terminal).

## Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Header component with theme toggle
│   │   ├── Content.jsx     # Main content area
│   │   ├── Card.jsx        # Reusable card component
│   │   └── Footer.jsx      # Footer component
│   ├── App.jsx             # Main app component with theme state management
│   ├── App.css             # App-specific styles
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles with CSS variables
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## How It Works

### State Management

The `App` component uses React's `useState` hook to track the current theme:

```javascript
const [theme, setTheme] = useState('light')
```

### Dynamic Style Changes

1. **CSS Variables**: The application uses CSS custom properties (variables) defined in `:root` and `[data-theme="dark"]` selectors.

2. **Theme Application**: When the theme state changes, a `useEffect` hook updates the `data-theme` attribute on the document root:
   ```javascript
   document.documentElement.setAttribute('data-theme', theme)
   ```

3. **Automatic Updates**: All CSS variables automatically update based on the `data-theme` attribute, causing all elements to re-render with the new theme colors.

### Theme Toggle

- The toggle switch in the header allows users to switch between light and dark themes
- The switch position indicates the current theme (left = light, right = dark)
- Clicking the toggle updates the theme state, which triggers the style changes

### Persistence

- Theme preference is saved to `localStorage` using the key `'theme'`
- On page load, the app checks for a saved theme preference
- If no preference exists, it checks the system's color scheme preference

## Implementation Details

### Theme Initialization

```javascript
useEffect(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    setTheme(savedTheme)
  } else {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark')
    }
  }
}, [])
```

### Theme Application

```javascript
useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('theme', theme)
}, [theme])
```

### CSS Variable System

```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #333333;
  /* ... other light theme variables */
}

[data-theme="dark"] {
  --bg-primary: #1a1a1a;
  --text-primary: #e0e0e0;
  /* ... other dark theme variables */
}
```

## Usage

1. **Toggle Theme**: Click the toggle switch in the top right corner of the header
2. **Theme Persists**: Your theme preference will be saved and restored on page reload
3. **System Preference**: On first visit, the app respects your system's theme preference

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational purposes as part of Experiment 3.

## Author

Created as part of Full Stack Development Experiment Series.

