import Link from "next/link";
import { notFound } from "next/navigation";
import api from "@/lib/api";
import TaskEditForm from "@/app/components/TaskEditForm";
import "../../../../styles/globals.css";

async function getTask(id) {
    try {
        const res = await api.get(`/tasks/${id}`);
        return res.data.data || res.data;
    } catch (error) {
        if (error.response?.status === 404) {
            notFound();
        }
        throw error;
    }
}

export default async function EditTaskPage({ params }) {
    const { id } = await params;
    const task = await getTask(id);

    return (
        <div className="p-6">
            <div className="container" style={{ maxWidth: "850px" }}>
                {/* Back link */}
                <p className="is-size-7 mb-3">
                    <Link href="/tasks" className="has-text-link">
                        ← Back to Tasks
                    </Link>
                </p>

                {/* Client-side edit form */}
                <TaskEditForm task={task} />
            </div>
        </div>
    );
}

export async function generateStaticParams() {
    if (
        !process.env.NEXT_PUBLIC_API_URL ||
        !process.env.NEXT_PUBLIC_API_TOKEN
    ) {
        return [];
    }
    try {
        const res = await api.get("/tasks");
        const tasks = res.data.data || res.data || [];
        return tasks
            .filter((task) => task?.id)
            .map((task) => ({ id: task.id.toString() }));
    } catch (error) {
        console.warn("Unable to pre-generate task edit pages:", error.message);
        return [];
    }
}
