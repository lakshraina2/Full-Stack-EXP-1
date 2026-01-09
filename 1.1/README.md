# Counter App - Experiment 1.1

A simple React-based Single Page Application (SPA) that demonstrates basic state management using React hooks. This counter application allows users to increment, decrement, and reset a counter value.

## Features

- ✅ Increment counter
- ✅ Decrement counter
- ✅ Reset counter to zero
- ✅ Real-time counter display
- ✅ Modern React 19 with Hooks

## Technologies Used

- **React** ^19.2.0 - UI library
- **Vite** ^7.2.4 - Build tool and development server
- **ESLint** - Code linting and quality assurance

## Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn package manager

## Installation

1. Navigate to the project directory:
   ```bash
   cd counter-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Build for Production

Create a production build:
```bash
npm run build
```

The optimized files will be generated in the `dist` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## Project Structure

```
counter-app/
├── public/
│   └── vite.svg          # Vite logo
├── src/
│   ├── assets/
│   │   └── react.svg     # React logo
│   ├── App.jsx           # Main application component
│   ├── App.css           # Application styles
│   ├── index.css         # Global styles
│   └── main.jsx          # Application entry point
├── index.html            # HTML template
├── package.json          # Project dependencies and scripts
├── vite.config.js        # Vite configuration
└── eslint.config.js      # ESLint configuration
```

## How It Works

The application uses React's `useState` hook to manage the counter state:

- **Increment**: Increases the counter by 1
- **Decrement**: Decreases the counter by 1
- **Reset**: Sets the counter back to 0

The state is updated in real-time, and React automatically re-renders the component when the state changes.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This is an experimental project for learning purposes.

