"use client";

import { useState } from "react";
import api from "@/lib/api";
import { useRouter } from "next/navigation";

export default function NewProjectPage() {
    const router = useRouter();
    const [form, setForm] = useState({ name: "", description: "" });
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        api.post("/projects", form)
            .then(() => {
                setSuccess("Project created successfully!");
                setError(null);
                setForm({ name: "", description: "" });

                setTimeout(() => {
                    router.push("/projects");
                }, 800);
            })
            .catch((err) => {
                setError(err.message);
                setSuccess("");
            });
    };

    return (
        <div className="new-project-page">
            <h1 className="add-project-title title is-3 mb-4">Add New Project</h1>

            {error && (
                <div className="notification is-danger is-light">
                    <button
                        className="delete"
                        onClick={() => setError(null)}
                        type="button"
                    ></button>
                    <strong>Error:</strong> {error}
                </div>
            )}

            {success && (
                <div className="notification is-success is-light">
                    <button
                        className="delete"
                        onClick={() => setSuccess("")}
                        type="button"
                    ></button>
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="box">
                {/* Project name */}
                <div className="field">
                    <label className="label">Project Name</label>
                    <div className="control">
                        <input
                            className="input"
                            type="text"
                            placeholder="Enter a project name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                            required
                        />
                    </div>
                </div>

                {/* Description */}
                <div className="field">
                    <label className="label">Description</label>
                    <div className="control">
                        <textarea
                            className="textarea"
                            placeholder="Describe the project (optional)"
                            value={form.description}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    description: e.target.value,
                                })
                            }
                            rows={3}
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div className="field is-grouped">
                    <div className="control ">
                        <button type="submit" className="button is-primary add-project-button">
                            Add Project
                        </button>
                    </div>
                    <div className="control">
                        <button
                            type="button"
                            className="button is-light"
                            onClick={() => router.push("/projects")}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
