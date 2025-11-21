import Link from "next/link";
import { notFound } from "next/navigation";
import api from "@/lib/api";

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

export default async function ProjectDetail({ params }) {
    const { id } = params;
    const project = await getProject(id);

    const createdAt =
        project.created?.human ||
        project.created?.string ||
        project.created_at ||
        "—";

    const workspace = project.workspace;

    return (
        <div className="p-6 project-detail-page">
            {/* Back to list */}
            <p className="is-size-7 mb-3">
                <Link
                    href="/projects"
                    className="has-text-link"
                >
                    ← Back to Projects
                </Link>
            </p>

            {/* Project Details Card */}
            <div className="box mb-4">
                <h1 className="title has-text-black is-3 mb-2">
                    {project.name}
                </h1>

                {project.description && (
                    <p className="is-size-6 mt-1 has-text-black">
                        {project.description}
                    </p>
                )}

                <div className="columns mt-4">
                    <div className="column is-half">
                        <p className="is-size-7 has-text-grey">
                            Project ID
                        </p>
                        <p className="is-family-monospace is-size-7 has-text-black">
                            {project.id}
                        </p>
                    </div>

                    <div className="column is-half">
                        <p className="is-size-7 has-text-grey">
                            Created
                        </p>
                        <p className="is-size-7 has-text-black">
                            {createdAt}
                        </p>
                    </div>
                </div>
            </div>

            {/* Workspace Info Card */}
            {workspace && (
                <div className="box">
                    <h2 className="title project-title is-5 mb-3">
                        Workspace
                    </h2>

                    <div className="columns is-multiline">
                        <div className="column is-half">
                            <p className="is-size-7 has-text-grey">
                                Name
                            </p>
                            <p className="is-size-6 has-text-black">
                                {workspace.name}
                            </p>
                        </div>

                        {workspace.identifier && (
                            <div className="column is-half">
                                <p className="is-size-7 has-text-grey">
                                    Identifier
                                </p>
                                <p className="is-size-7 has-text-black tag is-light">
                                    {workspace.identifier}
                                </p>
                            </div>
                        )}

                        {workspace.description && (
                            <div className="column is-full">
                                <p className="is-size-7 has-text-grey">
                                    Description
                                </p>
                                <p className="is-size-6 has-text-black">
                                    {workspace.description}
                                </p>
                            </div>
                        )}

                        {workspace.created?.human && (
                            <div className="column is-half">
                                <p className="is-size-7 has-text-grey">
                                    Created
                                </p>
                                <p className="is-size-7 has-text-black">
                                    {workspace.created.human}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export async function generateStaticParams() {
    try {
        const res = await api.get("/projects");
        const projects = res.data.data || res.data || [];

        return projects.map((project) => ({
            id: project.id.toString(),
        }));
    } catch {
        return [];
    }
}
