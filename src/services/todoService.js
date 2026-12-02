
const API_URL = "http://localhost:5000/api/todos";

// GET - Get all tasks
export const getTodos = async () => {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch tasks");
    }

    return response.json();
};


// POST - Add task
export const addTodo = async (title) => {

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
    });

    if (!response.ok) {
        throw new Error("Failed to add task");
    }

    return response.json();
};


// PUT - Update task
export const updateTodo = async (id, data) => {

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Failed to update task");
    }

    return response.json();
};


// DELETE - Delete task
export const deleteTodo = async (id) => {

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete task");
    }

    return response.json();
};
