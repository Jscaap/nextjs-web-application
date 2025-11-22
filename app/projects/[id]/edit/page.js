import Link from "next/link";
import { notFound } from "next/navigation";
import api from "@/lib/api";
import ProjectEditForm from "@/app/components/ProjectEditForm";
import "../../../../styles/globals.css";

async function getProject(id) {
    try {
        const res = await api.get(`/projects/${id}`);
        return res.data.data || res.data;
    } catch (error) {
        if (error.response?.status === 404) {
            notFound();
        }
        throw error;
    }
}

export default async function EditProjectPage({ params }) {
    const { id } = await params;
    const project = await getProject(id);

    return (
        <div className="p-6">
            <div className="container" style={{ maxWidth: "850px" }}>
                {/* Back link */}
                <p className="is-size-7 mb-3">
                    <Link href="/projects" className="has-text-link">
                        ← Back to Projects
                    </Link>
                </p>

                {/* Client-side form */}
                <ProjectEditForm project={project} />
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
        const res = await api.get("/projects");
        const projects = res.data.data || res.data || [];
        return projects
            .filter((project) => project?.id)
            .map((project) => ({ id: project.id.toString() }));
    } catch (error) {
        console.warn("Unable to pre-generate project edit pages:", error.message);
        return [];
    }
}
