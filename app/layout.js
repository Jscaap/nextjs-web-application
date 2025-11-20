// app/layout.js
import Link from "next/link";
import "../styles/globals.css";

export const metadata = {
    title: "Project Dashboard",
    description: "A simple project management dashboard built with Next.js and Bulma",
    openGraph: {
        title: "Project Dashboard",
        description: "A modern web application built with Next.js",
        images: [
            {
                url: "/logo.png",
                width: 800,
                height: 600,
                alt: "App Logo",
            },
        ],
        siteName: "Project Dashboard",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="has-background-light">
                {/* Top Navbar */}
                <nav
                    className="navbar my-navbar"
                    role="navigation"
                    aria-label="main navigation"
                >
                    <div className="navbar-brand">
                        <Link className="navbar-item" href="/">
                            <span className="title is-5 has-text-white">
                                Project Dashboard
                            </span>
                        </Link>
                    </div>

                    <div className="navbar-menu is-active">
                        <div className="navbar-start">
                            <Link className="navbar-item" href="/projects">
                                Projects
                            </Link>
                            <Link className="navbar-item" href="/tasks">
                                Tasks
                            </Link>
                        </div>

                        <div className="navbar-end">
                            <div className="navbar-item">
                                <div className="buttons">
                                    <span className="tag is-info is-light">
                                        Demo User
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Dashboard layout: sidebar + main content */}
                <div className="section pt-4 pb-5 my-sidebar">
                    <div className="container is-fluid">
                        <div className="columns">
                            {/* Sidebar */}
                            <aside className="column is-2 pr-4">
                                <nav className="menu box my-aside">
                                    <p className="menu-label">Workspace</p>
                                    <ul className="menu-list">
                                        <li>
                                            <Link href="/">
                                                Dashboard
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/workspaces">
                                                Workspaces
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/users">
                                                Users
                                            </Link>
                                        </li>
                                    </ul>

                                    <p className="menu-label">Projects</p>
                                    <ul className="menu-list">
                                        <li>
                                            <Link href="/projects">
                                                All Projects
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/projects/new">
                                                + New Project
                                            </Link>
                                        </li>
                                    </ul>

                                    <p className="menu-label">Tasks</p>
                                    <ul className="menu-list">
                                        <li>
                                            <Link href="/tasks">
                                                All Tasks
                                            </Link>
                                            <Link href="/tasks/projects">
                                                Project Tasks
                                            </Link>
                                            <Link href="/tasks/new">
                                                + New Task
                                            </Link>
                                        </li>
                                    </ul>

                                    <p className="menu-label">Comments</p>
                                    <ul className="menu-list">
                                        <li>
                                            <Link href="/comments">
                                                All Comments
                                            </Link>
                                        </li>
                                    </ul>

                                    <p className="menu-label">Milestones</p>
                                    <ul className="menu-list">
                                        <li>
                                            <Link href="/milestones">
                                                All Milestones
                                            </Link>
                                        </li>
                                    </ul>
                                </nav>
                            </aside>

                            {/* Main dashboard content (your pages) */}
                            <main className="column pl-4">
                                <div className="box">
                                    {children}
                                </div>
                            </main>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="footer">
                    <div className="content has-text-centered">
                        <p>
                            © 2025 <strong>Project Dashboard</strong>. Built
                            with Next.js &amp; Bulma.
                        </p>
                    </div>
                </footer>
            </body>
        </html>
    );
}
