import { useContext, useState } from "react";
import TaskContext from "./tasksContext";

function NewTask(props){
    const [tasks, setTasks] = useContext(TaskContext);

    const handleAddTask = (e) => {
        const newTask = e.target.value;
        if (newTask.trim().length < 5) {
            props.setError("Task must be minimum 5 characters");
            return;
        }
        setTasks([
            ...tasks,
            { id: Date.now(), text: newTask.trim(), done: false },
        ]);
        props.setError("");
    };

    return(
        <input 
            type="text" 
            placeholder="Create new task"
            onKeyDown={(e) => e.key == 'Enter' && handleAddTask(e)}
        />
    )
}

export default NewTask;