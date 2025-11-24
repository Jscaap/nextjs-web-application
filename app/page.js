"use client";

export default function HomePage() {
    return (
        <main className="dashboard-home">
            <h1 className="dashboard-title">Hi, Jessica!</h1>
            <p className="dashboard-subtitle">
                Choose an area to manage your projects.
            </p>

            <div className="dashboard-grid">
                {/* Projects */}
                <div className="dash-card dash-purple">
                    <h2>Projects</h2>
                    <p>Manage all projects, create new ones, or explore details.</p>
                </div>

                {/* Tasks */}
                <div className="dash-card dash-pink">
                    <h2>Tasks</h2>
                    <p>Organize tasks, due dates, and track progress.</p>
                </div>

                {/* Checklist */}
                <div className="dash-card dash-blue">
                    <h2>Checklist Items</h2>
                    <p>Review and manage task checklist items for your projects.</p>
                </div>

                {/* Milestones */}
                <div className="dash-card dash-orange">
                    <h2>Milestones</h2>
                    <p>Track key milestones and progress across your projects.</p>
                </div>

                {/* Comments */}
                <div className="dash-card dash-green">
                    <h2>Comments</h2>
                    <p>Read all project comments and collaborate with your team.</p>
                </div>
            </div>
        </main>
    );
}


