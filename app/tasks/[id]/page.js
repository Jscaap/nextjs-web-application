import Link from "next/link";
import { notFound } from "next/navigation";
import api from "@/lib/api";

// Fetch single task
async function getTask(id) {
    try {
        const res = await api.get(`/tasks/${id}`);
        return res.data.data || res.data;
    } catch (error) {
        if (error.response?.status === 404) notFound();
        throw error;
    }
}

export default async function TaskDetail({ params }) {
    const { id } = params;
    const task = await getTask(id);

    const createdAt =
        task.created?.human ||
        task.created?.string ||
        "—";

    const project = task.project;
    const checklist = task.checklist_items || [];

    return (
        <div className="p-6 task-detail-page">
            <div className="container" style={{ maxWidth: "850px" }}>
                
                {/* Back link */}
                <p className="is-size-7 mb-3">
                    <Link href="/tasks" className="has-text-link">
                        ← Back to Tasks
                    </Link>
                </p>

                {/* Task Details */}
                <div className="box mb-4">
                    <h1 className="title has-text-black is-3 mb-2">
                        {task.name}
                    </h1>

                    {task.description && (
                        <p className="is-size-6 mt-1 has-text-black">
                            {task.description}
                        </p>
                    )}

                    <div className="columns mt-4">
                        <div className="column is-half">
                            <p className="is-size-7 has-text-grey">Task ID</p>
                            <p className="is-family-monospace is-size-7 has-text-black">
                                {task.id}
                            </p>
                        </div>

                        <div className="column is-half">
                            <p className="is-size-7 has-text-grey">Created</p>
                            <p className="is-size-7 has-text-black">{createdAt}</p>
                        </div>
                    </div>

                    <div className="columns">
                        <div className="column is-half">
                            <p className="is-size-7 has-text-grey">Status</p>
                            <span
                                className={`tag is-size-7 ${
                                    task.status === "todo"
                                        ? "is-warning"
                                        : task.status === "in_progress"
                                        ? "is-info"
                                        : "is-success"
                                }`}
                            >
                                {task.status}
                            </span>
                        </div>

                        {task.due_date && (
                            <div className="column is-half">
                                <p className="is-size-7 has-text-grey">Due Date</p>
                                <p className="is-size-7 has-text-black">{task.due_date}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Project Info */}
                {project && (
                    <div className="box mb-4">
                        <h2 className="title project-title is-5 mb-3">
                            Project
                        </h2>

                        <p className="is-size-7 has-text-grey">Name</p>
                        <p className="is-size-6 has-text-black mb-3">{project.name}</p>

                        {project.description && (
                            <>
                                <p className="is-size-7 has-text-grey">Description</p>
                                <p className="is-size-6 has-text-black mb-3">
                                    {project.description}
                                </p>
                            </>
                        )}

                        {project.created?.human && (
                            <>
                                <p className="is-size-7 has-text-grey">Created</p>
                                <p className="is-size-7 has-text-black">{project.created.human}</p>
                            </>
                        )}
                    </div>
                )}

                {/* Checklist */}
                <div className="box">
                    <h2 className="title project-title is-5 mb-3">
                        Checklist Items
                    </h2>

                    {checklist.length === 0 ? (
                        <p className="is-size-7 has-text-grey">
                            No checklist items.
                        </p>
                    ) : (
                        <ul className="mt-2">
                            {checklist.map((item) => (
                                <li
                                    key={item.id}
                                    className="mb-2 is-size-7 has-text-black"
                                >
                                    <span
                                        className={`tag mr-2 ${
                                            item.completed
                                                ? "is-success"
                                                : "is-warning is-light"
                                        }`}
                                    >
                                        {item.completed ? "Done" : "Pending"}
                                    </span>
                                    {item.label}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

            </div>
        </div>
    );
}

export async function generateStaticParams() {
    try {
        const res = await api.get("/tasks");
        const tasks = res.data.data || res.data || [];
        return tasks.map((task) => ({ id: task.id.toString() }));
    } catch {
        return [];
    }
}
