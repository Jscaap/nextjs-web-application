"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function ProjectEditForm({ project }) {
    const router = useRouter();

    const [form, setForm] = useState({
        name: project.name || "",
        description: project.description || "",
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");

    const handleChange = (field) => (e) => {
        setForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        setSuccess("");

        api.put(`/projects/${project.id}`, form)
            .then(() => {
                setSuccess("Project updated successfully!");
                setTimeout(() => {
                    router.push(`/projects/${project.id}`);
                }, 800);
            })
            .catch((err) => {
                setError("Unable to save changes. " + err.message);
            })
            .finally(() => setSaving(false));
    };

    return (
        <form onSubmit={handleSubmit} className="box">
            {/* Error */}
            {error && (
                <div className="notification is-danger is-light">
                    <button
                        className="delete"
                        type="button"
                        onClick={() => setError(null)}
                    ></button>
                    {error}
                </div>
            )}

            {/* Success */}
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

            {/* Project Name */}
            <div className="field">
                <label className="label">Project Name</label>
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
                        className={`button is-primary ${
                            saving ? "is-loading" : ""
                        }`}
                    >
                        Save Changes
                    </button>
                </div>
                <div className="control">
                    <button
                        type="button"
                        className="button is-light"
                        onClick={() => router.push(`/projects/${project.id}`)}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </form>
    );
}
