import { useContext } from "react";
import  deleteIcon from './assets/material-symbols_delete.svg'
import TaskContext from "./tasksContext";

function Task(props){
const [tasks, setTasks] = useContext(TaskContext);

    const taskItem =  props.task;

    const toggleTask = () => {
        setTasks(
            tasks.map((task) =>
            task.id === taskItem.id ? { ...task, done: !task.done } : task
            )
        );
    };

    const deleteTask = () => {
        if(confirm(`Are you sure you went to delete this task?`)){
            setTasks(tasks.filter((task) => task.id !== taskItem.id));
        }        
    };


    return(
        <li>
            <div className="taskContent">
                <div className="checkbox" onClick={toggleTask}>
                    <input type="checkbox" name="taskItem" checked={taskItem.done} onChange={toggleTask}/>
                </div>
                <label htmlFor="taskItem">{taskItem.text}</label>
            </div>
            <button onClick={deleteTask}><img src={deleteIcon} alt="" /></button> 
        </li>
    )
}

export default Task;