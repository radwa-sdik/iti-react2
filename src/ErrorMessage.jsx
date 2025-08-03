import { useContext } from "react";
import TaskContext from "./tasksContext";

function ErrorMessage(props){
    if(props.error == '') return
    return <p>{props.error}</p>
}

export default ErrorMessage;