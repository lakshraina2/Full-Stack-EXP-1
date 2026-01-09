# Simple Form SPA - Experiment 4

A basic Single Page Application (SPA) built with React that demonstrates form handling with state management.

## Features

1. **Form Fields**: Name, Email, Phone, and Message fields
2. **State Management**: Uses React's `useState` hook to store form input values
3. **Data Display**: Shows submitted data below the form after submission

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Building for Production

To create a production build:

```bash
npm run build
```

## Project Structure

```
.
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── vite.config.js     # Vite configuration
├── src/
│   ├── main.jsx       # React entry point
│   ├── App.jsx        # Main form component
│   ├── App.css        # Component styles
│   └── index.css      # Global styles
└── README.md          # This file
```

## Implementation Details

- **Form State**: Managed using `useState` hook with an object containing all form fields
- **Controlled Components**: All form inputs are controlled components, bound to state
- **Form Submission**: On submit, data is stored in `submittedData` state and displayed
- **Form Reset**: Form fields are cleared after successful submission

