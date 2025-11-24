"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import "../../../styles/globals.css";

export default function NewChecklistItemPage() {
    const router = useRouter();

    const [tasks, setTasks] = useState([]);
    const [loadingTasks, setLoadingTasks] = useState(true);

    const [form, setForm] = useState({
        label: "",
        completed: "0", 
        task_id: "",
    });

    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");

    useEffect(() => {
        api.get("/tasks")
            .then((res) => {
                const data = res.data.data || res.data || [];
                setTasks(data);

                if (data.length > 0) {
                    setForm((prev) => ({
                        ...prev,
                        task_id: data[0].id,
                    }));
                }
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoadingTasks(false));
    }, []);

    const handleChange = (field) => (e) => {
        setForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.task_id) {
            setError("Please select a task for this checklist item.");
            setSuccess("");
            return;
        }

        setError(null);
        setSuccess("");

        // build the payload (data that send to the API)
        const payload = {
            label: form.label,
            completed: form.completed === "1" ? 1 : 0,
            task_id: form.task_id,
        };

        api.post("/checklist-items", payload)
            .then(() => {
                setSuccess("Checklist item created successfully!");

                // reset form but keep selected task
                setForm((prev) => ({
                    ...prev,
                    label: "",
                    completed: "0",
                }));

                // redirect after a short delay
                setTimeout(() => {
                    router.push("/checklist-items");
                }, 800);
            })
            .catch((err) => {
                setError(err.message);
                setSuccess("");
            });
    };

    return (
        <div className="new-project-page p-6">
            <h1 className="project-title is-3">Add New Checklist Item</h1>

            {error && (
                <div className="notification is-danger is-light">
                    <button
                        className="delete"
                        type="button"
                        onClick={() => setError(null)}
                    ></button>
                    <strong>Error:</strong> {error}
                </div>
            )}

            {success && (
                <div className="notification is-success is-light">
                    <button
                        className="delete"
                        type="button"
                        onClick={() => setSuccess("")}
                    ></button>
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="box">
                {/* Checklist label */}
                <div className="field">
                    <label className="label">Checklist Label</label>
                    <div className="control">
                        <input
                            className="input"
                            type="text"
                            value={form.label}
                            onChange={handleChange("label")}
                            required
                        />
                    </div>
                </div>

                {/* Task select */}
                <div className="field">
                    <label className="label">Task</label>
                    <div className="control">
                        {loadingTasks ? (
                            <p>Loading tasks...</p>
                        ) : tasks.length === 0 ? (
                            <p className="has-text-grey">
                                No tasks available. Please create a task first.
                            </p>
                        ) : (
                            <div className="select is-fullwidth">
                                <select
                                    value={form.task_id}
                                    onChange={handleChange("task_id")}
                                    required
                                >
                                    <option value="">-- Choose a task --</option>
                                    {tasks.map((task) => (
                                        <option key={task.id} value={task.id}>
                                            {task.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>
                </div>

                {/* Completed status */}
                <div className="field">
                    <label className="label">Status</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select
                                value={form.completed}
                                onChange={handleChange("completed")}
                            >
                                <option value="0">Not completed</option>
                                <option value="1">Completed</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="field is-grouped">
                    <div className="control">
                        <button
                            type="submit"
                            className="button is-primary"
                            disabled={tasks.length === 0}
                        >
                            Add Checklist Item
                        </button>
                    </div>
                    <div className="control">
                        <button
                            type="button"
                            className="button is-light"
                            onClick={() => router.push("/checklist-items")}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
