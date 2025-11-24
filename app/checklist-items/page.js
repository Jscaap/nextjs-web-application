"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import "../../styles/globals.css";

export default function ChecklistItemsPage() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState(null);

    const fetchChecklistItems = () => {
        api.get("/checklist-items")
            .then((res) => setItems(res.data.data || res.data))
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        fetchChecklistItems();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm("Delete this checklist item?")) return;
        try {
            await api.delete(`/checklist-items/${id}`);

            setItems((prev) => prev.filter((item) => item.id !== id));
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold mb-3 project-title">
                    Checklist Items
                </h1>
            </div>

            {/* Error */}
            {error && (
                <p className="text-red-600 mb-4">Error: {error}</p>
            )}

            {/* Cards */}
            <div className="columns is-multiline">
                {items.map((item) => {
                    const completed =
                        item.completed === 1 || item.completed === true;

                    return (
                        <div
                            key={item.id}
                            className="project-box column is-one-quarter"
                        >
                            <div className="box task-card">

                                {/* Label */}
                                <p className="project-title has-text-weight-semibold">
                                    {item.label}
                                </p>

                                {/* Completed Tag */}
                                <p className="is-size-7 has-text-grey mb-2">
                                    Status:{" "}
                                    <span
                                        className={`tag ${
                                            completed
                                                ? "is-success"
                                                : "is-warning is-light"
                                        }`}
                                    >
                                        {completed
                                            ? "Completed"
                                            : "Not completed"}
                                    </span>
                                </p>

                                {/* Task ID */}
                                <p className="is-size-7 has-text-grey mb-3">
                                    Task ID:{" "}
                                    <span className="is-family-monospace">
                                        {item.task_id}
                                    </span>
                                </p>


                                {/* ACTION BUTTONS — just like Projects */}
                                <div className="project-actions is-flex is-justify-content-space-between mt-auto">
                                    {/* View CHECKLIST (not task) */}
                                    <Link
                                        href={`/checklist-items/${item.id}`}
                                        className="button is-small view-btn"
                                    >
                                        View
                                    </Link>

                                    {/* Edit Checklist */}
                                    <Link
                                        href={`/checklist-items/${item.id}/edit`}
                                        className="button is-small edit-btn"
                                    >
                                        Edit
                                    </Link>

                                    {/* Delete Checklist */}
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="button is-small delete-btn"
                                    >
                                        Delete
                                    </button>
                                </div>


                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
