"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import "../../../styles/globals.css";

export default function ProjectTasksPage() {
    const [projects, setProjects] = useState([]);
    const [selectedProjectId, setSelectedProjectId] = useState("");
    const [selectedProjectName, setSelectedProjectName] = useState("");
    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState(null);
    const [loadingProjects, setLoadingProjects] = useState(true);
    const [loadingTasks, setLoadingTasks] = useState(false);

    useEffect(() => {
        api.get("/projects")
            .then((res) => {
                const data = res.data.data || res.data || [];
                setProjects(data);

                if (data.length > 0) {
                    const first = data[0];
                    setSelectedProjectId(first.id);
                    setSelectedProjectName(first.name);
                    fetchTasksForProject(first.id, first.name);
                }
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoadingProjects(false));
    }, []);

    const fetchTasksForProject = (projectId, projectName) => {
        if (!projectId) return;
        setLoadingTasks(true);
        setError(null);

        api.get(`/tasks/projects/${projectId}`)
            .then((res) => {
                setTasks(res.data.data || res.data || []);
                setSelectedProjectId(projectId);
                setSelectedProjectName(projectName || "");
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoadingTasks(false));
    };

    const handleProjectChange = (e) => {
        const projectId = e.target.value;
        const project = projects.find((p) => p.id === projectId);
        if (project) {
            fetchTasksForProject(project.id, project.name);
        } else {
            setTasks([]);
            setSelectedProjectId("");
            setSelectedProjectName("");
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-5">
                <div>
                    <h1 className="text-2xl font-bold mt-5 project-title">
                        Project Tasks
                    </h1>
                </div>
            </div>

            {loadingProjects && <p>Loading projects...</p>}

            {error && (
                <p className="text-red-600 mb-4">Error: {error}</p>
            )}

            {/* Project selector */}
            {projects.length > 0 && (
                <div className="mb-4">
                    <label className="label-select pr-3">Select a project</label>
                    <div className="select">
                        <select
                            value={selectedProjectId}
                            onChange={handleProjectChange}
                        >
                            <option value="">-- Choose a project --</option>
                            {projects.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            )}

            {/* Tasks for selected project */}
            {selectedProjectId && (
                <h2 className="title-task-for is-4 mt-5 mb-3">
                    Tasks for: {selectedProjectName || selectedProjectId}
                </h2>
            )}

            {loadingTasks && selectedProjectId && (
                <p>Loading tasks for this project...</p>
            )}

            {!loadingTasks && selectedProjectId && tasks.length === 0 && (
                <p className="has-text-grey">
                    No tasks found for this project.
                </p>
            )}

            <div className="columns is-multiline">
                {tasks.map((task) => (
                    <div key={task.id} className="project-box column is-one-quarter">
                        <div className="box task-card">
                            <p className="project-title has-text-weight-semibold">
                                {task.name}
                            </p>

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
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

