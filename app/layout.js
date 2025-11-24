// app/layout.js
import Link from "next/link";
import "../styles/globals.css";

export const metadata = {
    title: "Project Dashboard",
    description: "A simple project management dashboard built with Next.js and Bulma",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="app-body">
                <div className="app-shell">
                    <div className="app-main">
                        {/* LEFT PURPLE SIDEBAR */}
                        <aside className="app-sidebar">
                            <nav className="sidebar-nav">
                                <div className="sidebar-quicklinks">
                                    <ul>
                                        <p className="sidebar-quick-title mt-3">Users</p>
                                        <li><Link href="/users" className="sidebar-link-block">Users</Link></li>

                                        <p className="sidebar-quick-title mt-3">Projects</p>
                                        <li><Link href="/projects" className="sidebar-link-block">All Projects</Link></li>
                                        <li><Link href="/projects/new" className="sidebar-link-block">+ New Project</Link></li>

                                        <p className="sidebar-quick-title mt-3">Tasks</p>
                                        <li><Link href="/tasks" className="sidebar-link-block">All Tasks</Link></li>
                                        <li><Link href="/tasks/projects" className="sidebar-link-block">Project Tasks</Link></li>
                                        <li><Link href="/tasks/new" className="sidebar-link-block">+ New Task</Link></li>

                                        <p className="sidebar-quick-title mt-3">Checklist</p>
                                        <li><Link href="/checklist-items" className="sidebar-link-block">Checklist Items</Link></li>
                                        <li><Link href="/checklist-items/new" className="sidebar-link-block">+ New Checklist Items</Link></li>

                                        <p className="sidebar-quick-title mt-3">Milestones</p>
                                        <li><Link href="/" className="sidebar-link-block">All Milestones</Link></li>

                                        <p className="sidebar-quick-title mt-3">Comments</p>
                                        <li><Link href="/" className="sidebar-link-block">All Comments</Link></li>
                                    </ul>
                                </div>
                            </nav>
                        </aside>

                        {/* MAIN CONTENT AREA */}
                        <div className="app-content">
                            {/* TOP BAR */}
                            <header className="app-topbar pl-5 pr-5">
                                <div>
                                    <Link href="/" className="app-topbar-title-link">
                                        <h1 className="app-topbar-title">Dashboard</h1>
                                    </Link>
                                </div>

                                <div className="app-topbar-right">
                                    <div className="app-search">
                                        <span className="app-search-icon">🔍</span>
                                        <input
                                            className="input app-search-input"
                                            type="text"
                                            placeholder="Search"
                                        />
                                    </div>

                                    <div className="app-avatar">
                                        <span>JP</span>
                                    </div>
                                </div>
                            </header>

                            {/* MAIN CONTENT */}
                            <main className="app-grid-main">
                                <section className="overview-card">
                                    <p className="is-size-7 has-text-white-bis mb-2">
                                        Overview
                                    </p>
                                    <h2 className="title is-4 has-text-white mb-1">
                                        Project Overview
                                    </h2>
                                    <p className="is-size-7 has-text-white-bis">
                                        Use the navigation on the left to manage everything.
                                    </p>
                                </section>

                                <section className="box main-content-card">
                                    {children}
                                </section>
                            </main>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <footer className="footer app-footer">
                        <div className="content has-text-centered">
                            <p>
                                © 2025 <strong>Project Dashboard</strong>. Built with Next.js & Bulma.
                            </p>
                        </div>
                    </footer>
                </div>
            </body>
        </html>
    );
}
