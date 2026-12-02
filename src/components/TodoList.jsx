
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onEdit, onDelete }) {

    return (
        <div className="todo-list">

            {todos.length === 0 ? (
                <p className="empty">No tasks found!</p>
            ) : (

                todos.map((todo) => (
                    <TodoItem
                        key={todo._id}
                        todo={todo}
                        onToggle={onToggle}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))

            )}

        </div>
    );
}

export default TodoList;
