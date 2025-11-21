"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import "../../styles/globals.css";

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState(null);

    const fetchTasks = () => {
        api.get("/tasks")
            .then((res) => setTasks(res.data.data || res.data))
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this task?")) return;
        try {
            await api.delete(`/tasks/${id}`);
            setTasks((prev) => prev.filter((t) => t.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold mb-3 project-title">Tasks</h1>

                <Link
                    href="/tasks/new"
                    className="add-project-button bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Add New Task
                </Link>
            </div>

            {error && (
                <p className="text-red-600 mb-4">Error: {error}</p>
            )}

            <div className="columns is-multiline">
                {tasks.map((task) => (
                    <div key={task.id} className="project-box column is-one-quarter">
                        <div className="box task-card">
                            
                            {/* Task Title */}
                            <Link
                                href={`/tasks/${task.id}`}
                                className="project-title has-text-weight-semibold"
                            >
                                {task.name}
                            </Link>

                            {/* Description */}
                            <p className="is-size-7 has-text-grey mb-3">
                                {task.description || "No description"}
                            </p>

                            {/* Status */}
                            <span
                                className={`tag mb-2 ${
                                    task.status === "todo"
                                        ? "is-warning"
                                        : task.status === "in-progress"
                                        ? "is-info"
                                        : "is-success"
                                }`}
                            >
                                {task.status}
                            </span>

                            {/* Due Date */}
                            {task.due_date && (
                                <p className="is-size-7 mt-2 has-text-black">
                                    <strong>Due:</strong> {task.due_date}
                                </p>
                            )}

                            {/* Created */}
                            {task.created?.human && (
                                <p className="is-size-7 has-text-black">
                                    Created: {task.created.human}
                                </p>
                            )}

                            {/* Buttons */}
                            <div className="task-actions buttons is-flex is-justify-content-space-between">
                                <Link
                                    href={`/tasks/${task.id}`}
                                    className="button is-small view-btn"
                                >
                                    View
                                </Link>

                                <Link
                                    href={`/tasks/${task.id}/edit`}
                                    className="button is-small edit-btn"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() => handleDelete(task.id)}
                                    className="button is-small delete-btn"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
