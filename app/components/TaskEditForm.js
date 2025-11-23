"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import "../../styles/globals.css";

export default function TaskEditForm({ task }) {
    const router = useRouter();

    const [projects, setProjects] = useState([]);
    const [loadingProjects, setLoadingProjects] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");

    const [form, setForm] = useState({
        name: task.name || "",
        description: task.description || "",
        status: task.status || "todo",
        due_date: task.due_date || "",
        project_id: task.project?.id || "",
    });

    useEffect(() => {
        api.get("/projects")
            .then((res) => {
                const data = res.data.data || res.data || [];
                setProjects(data);

                if (!form.project_id && data.length > 0) {
                    setForm((prev) => ({
                        ...prev,
                        project_id: data[0].id,
                    }));
                }
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoadingProjects(false));
    }, []);

    const handleChange = (field) => (e) => {
        setForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.project_id) {
            setError("Please select a project for this task.");
            setSuccess("");
            return;
        }

        setError(null);
        setSuccess("");

        // Build payload to match API fields
        const payload = {
            name: form.name,
            description: form.description,
            status: form.status,       
            due_date: form.due_date || null,
            project_id: form.project_id,
        };

        api.put(`/tasks/${task.id}`, payload)
            .then(() => {
                setSuccess("Task updated successfully!");
                setTimeout(() => {
                    router.push("/tasks");
                }, 800);
            })
            .catch((err) => {
                setError(err.message);
                setSuccess("");
            });
    };

    return (
        <div className="new-project-page">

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
                {/* Task name */}
                <div className="field">
                    <label className="label">Task Name</label>
                    <div className="control">
                        <input
                            className="input"
                            type="text"
                            value={form.name}
                            onChange={handleChange("name")}
                            required
                        />
                    </div>
                </div>

                {/* Project select */}
                <div className="field">
                    <label className="label">Project</label>
                    <div className="control">
                        {loadingProjects ? (
                            <p>Loading projects...</p>
                        ) : projects.length === 0 ? (
                            <p className="has-text-grey">
                                No projects available. Please create a project first.
                            </p>
                        ) : (
                            <div className="select is-fullwidth">
                                <select
                                    value={form.project_id}
                                    onChange={handleChange("project_id")}
                                    required
                                >
                                    <option value="">-- Choose a project --</option>
                                    {projects.map((project) => (
                                        <option key={project.id} value={project.id}>
                                            {project.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>
                </div>

                {/* Status */}
                <div className="field">
                    <label className="label">Status</label>
                    <div className="control">
                        <div className="select is-fullwidth">
                            <select
                                value={form.status}
                                onChange={handleChange("status")}
                            >
                                <option value="todo">To do</option>
                                <option value="in_progress">In progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Due date */}
                <div className="field">
                    <label className="label">Due Date</label>
                    <div className="control">
                        <input
                            className="input"
                            type="date"
                            value={form.due_date || ""}
                            onChange={handleChange("due_date")}
                        />
                    </div>
                </div>

                {/* Description */}
                <div className="field">
                    <label className="label">Description</label>
                    <div className="control">
                        <textarea
                            className="textarea"
                            value={form.description}
                            onChange={handleChange("description")}
                            rows={3}
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div className="field is-grouped">
                    <div className="control">
                        <button
                            type="submit"
                            className="button is-primary"
                            disabled={projects.length === 0}
                        >
                            Update Task
                        </button>
                    </div>
                    <div className="control">
                        <button
                            type="button"
                            className="button is-light"
                            onClick={() => router.push("/tasks")}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
