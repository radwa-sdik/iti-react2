import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TaskContext from './tasksContext';
import NewTask from './newTaskInput'
import ErrorMessage from './errorMessage'
import TaskList from './TaskList';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Make a logo bigger", done: false },
    { id: 2, text: "Launch the Beta version", done: true },
    { id: 3, text: "Fix the car", done: false },
    { id: 4, text: "Make a dinner", done: false },
  ]);
  const [error, setError] = useState("");
  

  return (
      <main>
        <TaskContext.Provider value={[tasks, setTasks]}>
          <div id="createTask">
            <NewTask setError={setError}/>
            <ErrorMessage error={error}/>
          </div>
          <TaskList/>
        </TaskContext.Provider>
      </main>
  )
}

export default App
