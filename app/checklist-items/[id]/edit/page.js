import Link from "next/link";
import { notFound } from "next/navigation";
import api from "@/lib/api";
import ChecklistItemEditForm from "@/app/components/ChecklistItemEditForm";
import "../../../../styles/globals.css";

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

export default async function EditChecklistItemPage({ params }) {
    const { id } = params;
    const item = await getChecklistItem(id);

    return (
        <div className="p-6">
            <div className="container" style={{ maxWidth: "850px" }}>
                {/* Back link */}
                <p className="is-size-7 mb-3">
                    <Link href="/checklist-items" className="has-text-link">
                        ← Back to Checklist Items
                    </Link>
                </p>

                {/* Client-side edit form */}
                <ChecklistItemEditForm item={item} />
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
        const res = await api.get("/checklist-items");
        const items = res.data.data || res.data || [];
        return items
            .filter((item) => item?.id)
            .map((item) => ({ id: item.id.toString() }));
    } catch (error) {
        console.warn(
            "Unable to pre-generate checklist edit pages:",
            error.message
        );
        return [];
    }
}
