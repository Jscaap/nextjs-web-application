// app/checklist-items/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import api from "@/lib/api";
import "../../../styles/globals.css";

async function getChecklistItem(id) {
    try {
        const res = await api.get(`/checklist-items/${id}`);
        return res.data.data || res.data;
    } catch (error) {
        if (error.response?.status === 404) {
            notFound();
        }
        throw error;
    }
}

export default async function ChecklistItemDetail({ params }) {
    const { id } = params;
    const item = await getChecklistItem(id);

    const completed =
        item.completed === 1 || item.completed === true;

    return (
        <div className="p-6 project-detail-page">
            {/* Back to list */}
            <p className="is-size-7 mb-3">
                <Link href="/checklist-items" className="has-text-link">
                    ← Back to Checklist Items
                </Link>
            </p>

            {/* Checklist Item Card */}
            <div className="box mb-4">
                <h1 className="title has-text-black is-3 mb-2">
                    Checklist Item
                </h1>

                {/* Label */}
                {item.label && (
                    <p className="is-size-6 mt-1 has-text-black">
                        {item.label}
                    </p>
                )}

                <div className="columns mt-4 is-multiline">
                    {/* Checklist ID */}
                    <div className="column is-half">
                        <p className="is-size-7 has-text-grey">
                            Checklist ID
                        </p>
                        <p className="is-family-monospace is-size-7 has-text-black">
                            {item.id}
                        </p>
                    </div>

                    {/* Status */}
                    <div className="column is-half">
                        <p className="is-size-7 has-text-grey">
                            Status
                        </p>
                        <p className="is-size-7 has-text-black">
                            <span
                                className={`tag ${
                                    completed
                                        ? "is-success"
                                        : "is-warning is-light"
                                }`}
                            >
                                {completed ? "Completed" : "Not completed"}
                            </span>
                        </p>
                    </div>

                    {/* Task ID + link */}
                    {item.task_id && (
                        <div className="column is-half">
                            <p className="is-size-7 has-text-grey">
                                Task
                            </p>
                            <p className="is-size-7 has-text-black">
                                <span className="is-family-monospace">
                                    {item.task_id}
                                </span>{" "}
                                –{" "}
                                <Link
                                    href={`/tasks/${item.task_id}`}
                                    className="button is-link is-light is-rounded is-small"
                                >
                                    View Task
                                </Link>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export async function generateStaticParams() {
    try {
        const res = await api.get("/checklist-items");
        const items = res.data.data || res.data || [];

        return items
            .filter((item) => item?.id)
            .map((item) => ({
                id: item.id.toString(),
            }));
    } catch {
        return [];
    }
}

