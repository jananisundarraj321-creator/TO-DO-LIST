
function TodoItem({ todo, onToggle, onEdit, onDelete }) {

    return (
        <div className="todo-item">

            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo._id)}
            />

            <span className={todo.completed ? "completed" : ""}>
                {todo.title}
            </span>

            <div className="actions">

                <button
                    className="edit-btn"
                    onClick={() => onEdit(todo)}
                >
                    ✎ Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(todo._id)}
                >
                    🗑 Delete
                </button>

            </div>

        </div>
    );
}

export default TodoItem;
