
import { useState } from "react";
import "../styles/Todo.css";
import ToDo from "./ToDo";

function ToDoList() {
    const [tasks, setTasks] = useState<string[]>([]);
    const [newTask, setNewTask] = useState("");


    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setNewTask(value);
    };

    const addTask = () => {
        const newTasks = [
            ...tasks,
            newTask,
        ];
        setTasks(newTasks);
    };

    return (
        <div className="todo-list-container">
            <table className="todo-list">
                <thead>
                    <tr>
                        <th>
                            <div>
                                <input
                                    type="text"
                                    className="task-input"
                                    onChange={handleChange}
                                    placeholder="new task..."
                                />
                            </div>
                        </th>
                        <th >
                            <div onClick={addTask}>Add</div>
                        </th>
                        <th>
                            <div>Remove</div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        tasks && tasks.map((task, index) => {
                            return (
                                <ToDo
                                    index={index}
                                    task={task}
                                    tasks={tasks}
                                    setTasks={setTasks}
                                />
                            );
                        })
                    }
                </tbody>
            </table>
        </div>
    );
}

export default ToDoList;