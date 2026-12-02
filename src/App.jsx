
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import {
    getTodos,
    addTodo,
    updateTodo,
    deleteTodo
} from "./services/todoService";


function App() {

    const [todos, setTodos] = useState([]);

    const [filter, setFilter] = useState("all");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(true);


    // GET - Fetch all tasks from MongoDB
    useEffect(() => {

        async function fetchTodos() {

            try {

                const data = await getTodos();

                setTodos(data);

            }
            catch (error) {

                setError(error.message);

            }
            finally {

                setLoading(false);

            }

        }

        fetchTodos();

    }, []);


    // POST - Add new task
    async function handleAdd(title) {

        try {

            const newTodo = await addTodo(title);

            setTodos([...todos, newTodo]);

            setError("");

        }
        catch (error) {

            setError(error.message);

        }

    }


    // PUT - Complete / Undo task
    async function handleToggle(id) {

        try {

            const todo = todos.find(item => item._id === id);

            const updatedTodo = await updateTodo(id, {
                completed: !todo.completed
            });

            setTodos(
                todos.map(item =>
                    item._id === id ? updatedTodo : item
                )
            );

            setError("");

        }
        catch (error) {

            setError(error.message);

        }

    }


    // PUT - Edit task
    async function handleEdit(todo) {

        const updatedTitle = window.prompt(
            "Edit your task:",
            todo.title
        );

        if (updatedTitle === null || updatedTitle.trim() === "") {
            return;
        }

        try {

            const updatedTodo = await updateTodo(todo._id, {
                title: updatedTitle.trim()
            });

            setTodos(
                todos.map(item =>
                    item._id === todo._id ? updatedTodo : item
                )
            );

            setError("");

        }
        catch (error) {

            setError(error.message);

        }

    }


    // DELETE - Remove task
    async function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteTodo(id);

            setTodos(
                todos.filter(item => item._id !== id)
            );

            setError("");

        }
        catch (error) {

            setError(error.message);

        }

    }


    // Filter tasks
    const filteredTodos = todos.filter(todo => {

        if (filter === "active") {
            return !todo.completed;
        }

        if (filter === "completed") {
            return todo.completed;
        }

        return true;

    });


    return (

        <div className="app">

            <div className="todo-container">

                <Navbar />

                <div className="todo-content">

                    <TodoForm onAdd={handleAdd} />

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    <div className="filters">

                        <button
                            className={filter === "all" ? "active-filter" : ""}
                            onClick={() => setFilter("all")}
                        >
                            All ({todos.length})
                        </button>

                        <button
                            className={filter === "active" ? "active-filter" : ""}
                            onClick={() => setFilter("active")}
                        >
                            Active ({todos.filter(t => !t.completed).length})
                        </button>

                        <button
                            className={filter === "completed" ? "active-filter" : ""}
                            onClick={() => setFilter("completed")}
                        >
                            Completed ({todos.filter(t => t.completed).length})
                        </button>

                    </div>


                    {loading ? (

                        <p className="empty">Loading tasks...</p>

                    ) : (

                        <TodoList
                            todos={filteredTodos}
                            onToggle={handleToggle}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />

                    )}

                </div>

            </div>

        </div>

    );

}

export default App;
