import React, { useState } from "react";

interface ToDoProps {
    index: number,
    task: string,
    tasks: string[],
    setTasks: (tasks: string[]) => void;
};

function ToDo({ index, task, tasks, setTasks }: ToDoProps) {
    const [_input, setInput] = useState("");
    const [isEditting, setIsEditting] = useState(false);
    const [isChecked, setIsChecked] = useState(false);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setInput(value);
        tasks = [...tasks];
        tasks[index] = value;
        setTasks(tasks);
    }

    const handleEdit = () => {
        setIsEditting(!isEditting);
    };

    const handleDelete = () => {
        const newTaskList = tasks.filter((_, taskIndex) => taskIndex !== index);
        setTasks(newTaskList);
    };

    const handleChecked = (event : React.ChangeEvent<HTMLInputElement>) => {
        const { target } = event;
        target.checked = !target.checked; 
        // setIsChecked(!isChecked);
    };

    return(
        <tr key={ `task-${index}` } id={ `task-${index}` } className="task-container">
            <td>
                <div>
                    <input type="checkbox" defaultChecked={false} onChange={handleChecked}/>
                </div>
            </td>
            {
                isEditting ? (
                    <td>
                        <div>
                            <input onChange={handleChange} defaultValue={task}/>
                        </div>
                    </td>
                ) : (
                    <td>{task}</td>
                )
            }
            <td onClick={handleEdit}>Edit</td>
            <td onClick={handleDelete}>Delete</td>
        </tr>
    );
}

export default ToDo;