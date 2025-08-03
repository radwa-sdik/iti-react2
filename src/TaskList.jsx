import { useContext } from "react";
import TaskContext from "./tasksContext";
import Task from "./TaskItem";

function TaskList(){
    const [tasks, setTasks] = useContext(TaskContext);
    
    return(
        <ul id="taskList">
            {tasks.map((task) =>{   
            return <Task key={task.id} task={task}></Task>
        })}
        </ul>
    )
}

export default TaskList;