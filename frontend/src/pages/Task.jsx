import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const initialFormData = {
    title: "",
    description: "",
    priority: "low",
    status: "pending"
};

const Task = () => {
    const [tasks, setTasks] = useState([]);
    const [formData, setFormData] = useState(initialFormData);
    const [editing, setEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // Add or Update Task
    const onSubmit = (e) => {
        e.preventDefault();

        if (editing) {
            setTasks((prev) =>
                prev.map((task) =>
                    task.id === editId
                        ? { ...formData, id: editId }
                        : task
                )
            );
            alert("Task updated!");
        } else {
            const newTask = {
                ...formData,
                id: crypto.randomUUID()
            };

            setTasks((prev) => [...prev, newTask]);
            alert("Task added!");
        }

        setFormData(initialFormData);
        setEditing(false);
        setEditId(null);
    };

    // Edit Task
    const onEdit = (task) => {
        setFormData({
            title: task.title,
            description: task.description,
            priority: task.priority,
            status: task.status
        });

        setEditId(task.id);
        setEditing(true);
    };

    // Delete Selected Task
    const onDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        setTasks((prev) =>
            prev.filter((task) => task.id !== id)
        );

        if (editId === id) {
            setFormData(initialFormData);
            setEditing(false);
            setEditId(null);
        }
    };

    // Cancel Edit
    const cancelEdit = () => {
        setFormData(initialFormData);
        setEditing(false);
        setEditId(null);
    };

    return (
        <div className="bg-gray-100 min-h-screen p-6">

            <h1 className="text-3xl font-bold">
                Task Management
            </h1>

            <p className="text-gray-500 mt-2">
                Manage your daily tasks
            </p>

            <div className="bg-white border rounded-lg p-6 mt-5">

                <h2 className="text-xl font-semibold mb-4">
                    {editing ? "Edit Task" : "Create New Task"}
                </h2>

                <TaskForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={onSubmit}
                    editing={editing}
                />

                {editing && (
                    <button
                        type="button"
                        onClick={cancelEdit}
                        className="mt-3 border px-4 py-2 rounded"
                    >
                        Cancel Editing
                    </button>
                )}

            </div>

            <div className="mt-6">

                <h2 className="text-xl font-bold mb-4">
                    All Tasks: {tasks.length}
                </h2>

                <TaskList
                    tasks={tasks}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />

            </div>

        </div>
    );
};

export default Task;