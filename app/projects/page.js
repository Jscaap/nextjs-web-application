"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import "../../styles/globals.css";

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [error, setError] = useState(null);

    const fetchProjects = () => {
        api.get("/projects")
            .then((res) => setProjects(res.data.data || res.data))
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this project?")) return;
        try {
            await api.delete(`/projects/${id}`);
            setProjects((prev) => prev.filter((p) => p.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold mb-3 project-title">Projects</h1>

                <Link
                    href="/projects/new"
                    className="add-project-button bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Add New Project
                </Link>
            </div>

            {error && (
                <p className="text-red-600 mb-4">Error: {error}</p>
            )}

            <div className="columns is-multiline">
                {projects.map((project) => (
                    <div key={project.id} className="project-box column is-one-quarter">
                        <div className="box">
                            <Link
                                href={`/projects/${project.id}`}
                                className="project-title has-text-weight-semibold"
                            >
                                {project.name}
                            </Link>

                            <p className="is-size-7 has-text-grey mb-3">
                                {project.description || "No description"}
                            </p>

                            <div className="project-actions is-flex is-justify-content-space-between mt-auto">
                                <Link
                                    href={`/projects/${project.id}`}
                                    className="button is-small view-btn"
                                >
                                    View
                                </Link>

                                <Link
                                    href={`/projects/${project.id}/edit`}
                                    className="button is-small edit-btn"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() => handleDelete(project.id)}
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
