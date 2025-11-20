"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import "../../styles/globals.css";

const PAGE_SIZE = 5;

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        api.get("/users")
            .then((res) => {
                setUsers(res.data.data || res.data);
                setCurrentPage(1);
                setError(null);
            })
            .catch((err) => {
                setError(err.message);
                setSuccess("");
            })
            .finally(() => setLoading(false));
    }, []);

    const totalPages = Math.max(1, Math.ceil(users.length / PAGE_SIZE));

    const paginatedUsers = useMemo(() => {
        const start = (currentPage - 1) * PAGE_SIZE;
        return users.slice(start, start + PAGE_SIZE);
    }, [currentPage, users]);

    const goToPage = (page) => {
        setCurrentPage(Math.min(Math.max(page, 1), totalPages));
    };

    if (loading) return <p className="p-6 has-text-grey">Loading users...</p>;

    return (
        <div className="p-6">
            {/* Page title */}
            <h1 className="text-2xl font-bold mb-3 project-title">Users</h1>

            {/* Error and success messages */}
            {error && (
                <div className="notification is-danger is-light">
                    <button
                        className="delete"
                        type="button"
                        onClick={() => setError(null)}
                    ></button>
                    <p className="has-text-weight-semibold">
                        Unable to load users
                    </p>
                    <p>{error}</p>
                </div>
            )}

            {!error && success && (
                <div className="notification is-success is-light">
                    <button
                        className="delete"
                        type="button"
                        onClick={() => setSuccess("")}
                    ></button>
                    <p className="has-text-weight-semibold">Success</p>
                    <p>{success}</p>
                </div>
            )}

            {/* Summary box */}
            <div className="box mb-4 users-summary-box">
                <div className="columns is-vcentered is-mobile">
                    <div className="column is-narrow">
                        <p className="is-size-7 has-text-black uppercase">
                            Total users
                        </p>
                        <p className="is-size-3 has-text-black has-text-weight-semibold">
                            {users.length}
                        </p>
                    </div>
                    <div className="column has-text-right">
                        <span className="tag is-info is-light mr-2">
                            {PAGE_SIZE} per page
                        </span>
                        <span className="tag is-light">
                            Page {currentPage} of {totalPages}
                        </span>
                    </div>
                </div>
            </div>

            {/* Users table */}
            <div className="box-users users-table-wrapper">
                <table className="table is-fullwidth is-narrow">
                    <thead>
                        <tr>
                            <th className="has-text-black pt-3 pl-4">User</th>
                            <th className="has-text-black pt-3">Email</th>
                            <th className="has-text-black pt-3">Created</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedUsers.map((user) => {
                            const emailValue =
                                typeof user.email === "string"
                                    ? user.email
                                    : user.email?.address;
                            const verified =
                                typeof user.email === "object"
                                    ? user.email?.verified
                                    : undefined;
                            const createdValue =
                                user.created?.human ||
                                user.created?.string ||
                                "—";

                            return (
                                <tr key={user.id}>
                                    {/* User */}
                                    <td>
                                        <div className="is-flex is-align-items-center pt-3">
                                            <div>
                                                <p className="has-text-weight-semibold has-text-black pl-3">
                                                    {user.name}
                                                </p>
                                                <p className="is-size-7 has-text-grey pl-3">
                                                    ID: {user.id}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Email */}
                                    <td>
                                        <div className="is-flex is-align-items-center is-flex-wrap-wrap pt-3">
                                            <span className="is-size-7 mr-2 has-text-black">
                                                {emailValue || "N/A"}
                                            </span>
                                            {verified !== undefined && (
                                                <span
                                                    className={`tag is-rounded is-size-7 ${
                                                        verified
                                                            ? "is-success"
                                                            : "is-warning is-light"
                                                    }`}
                                                >
                                                    {verified
                                                        ? "Verified"
                                                        : "Unverified"}
                                                </span>
                                            )}
                                        </div>
                                    </td>

                                    {/* Created */}
                                    <td>
                                        <span className="tag is-light is-size-7 has-text-black mt-3">
                                            {createdValue}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Pagination controls */}
            <div className="mt-4 level">
                <div className="level-left">
                    <button
                        className="button is-small is-light"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>
                </div>

                <div className="level-item">
                    <p className="is-size-7 has-text-black">
                        Page {currentPage} of {totalPages}
                    </p>
                </div>

                <div className="level-right">
                    <button
                        className="button is-small is-light"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
