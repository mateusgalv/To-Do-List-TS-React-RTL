import React, { useState } from "react";

interface ToDoProps {
    index: number,
    task: string,
    tasks: string[],
    setTasks: (tasks: string[]) => void;
};

function ToDo({ index, task, tasks, setTasks }: ToDoProps) {
    const [input, setInput] = useState("");
    const [isEditting, setIsEditting] = useState(false);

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

    return(
        <tr id={`task-${index}`} className="task-container">
            <td>
                <input type="checkbox" />
            </td>
            {
                isEditting ? (
                    <input onChange={handleChange} defaultValue={task}/>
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