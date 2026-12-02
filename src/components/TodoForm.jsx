
import { useState } from "react";

function TodoForm({ onAdd }) {

    const [task, setTask] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (task.trim() === "") {
            alert("Please enter a task");
            return;
        }

        onAdd(task);
        setTask("");
    }

    return (
        <form className="todo-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter a task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button type="submit">+ Add</button>

        </form>
    );
}

export default TodoForm;
