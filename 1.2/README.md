# Experiment 1.2 - To-Do List Application

A simple and interactive To-Do List application built with React. This project demonstrates fundamental React concepts including state management, event handling, and component composition.

## Features

- ✅ **Add Tasks**: Create new tasks by typing and clicking "Add" or pressing Enter
- 🗑️ **Delete Tasks**: Remove tasks from the list with the delete button
- 📊 **Task Counter**: View the total number of tasks in real-time
- 🎨 **Clean UI**: Modern and user-friendly interface
- ⌨️ **Keyboard Support**: Press Enter to quickly add tasks

## Technologies Used

- **React** (v18.2.0) - UI library
- **React DOM** (v18.2.0) - React rendering
- **React Scripts** (v5.0.1) - Build tooling and development server

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd todo-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

Create an optimized production build:
```bash
npm run build
```

### Running Tests

Run the test suite:
```bash
npm test
```

## Project Structure

```
todo-app/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   ├── index.js            # Application entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies and scripts
└── README.md               # Project documentation
```

## How It Works

1. **State Management**: Uses React's `useState` hook to manage:
   - List of tasks (`tasks`)
   - Input field value (`inputValue`)

2. **Adding Tasks**: 
   - Validates that the input is not empty
   - Creates a new task object with a unique ID (timestamp)
   - Adds it to the tasks array
   - Clears the input field

3. **Deleting Tasks**:
   - Filters out the task with the matching ID
   - Updates the tasks state

4. **Task Counter**:
   - Dynamically displays the number of tasks
   - Handles singular/plural form correctly

## Usage

1. Type a task in the input field
2. Click "Add" or press Enter to add the task
3. Click "Delete" next to any task to remove it
4. View the total number of tasks at the bottom

## Future Enhancements

Potential features that could be added:
- Task completion/checkmark functionality
- Edit existing tasks
- Local storage persistence
- Task categories or tags
- Due dates and reminders
- Task filtering and sorting

## License

This project is part of a learning experiment and is for educational purposes.

