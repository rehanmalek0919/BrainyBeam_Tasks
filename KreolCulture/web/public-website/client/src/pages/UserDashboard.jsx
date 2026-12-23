
import { useEffect, useState } from "react";
import "./Dashboard.css";
import StoryFeed from "./StoryFeed";
import StoryDetail from "./StoryDetail";

function UserDashboard() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const path = window.location.pathname;

    const isStoriesPage = path === "/dashboard/stories";
    const isStoryDetailPage = path.startsWith("/dashboard/stories/");

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            window.location.href = "/login";
            return;
        }

        fetch("/api/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(async (response) => {
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error("Session expired");
                }

                setUser(data.user);
            })
            .catch(() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/login";
            })
            .finally(() => setLoading(false));
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
    };

    if (loading) {
        return <div className="dashboard-loading">Loading dashboard...</div>;
    }

    if (!user) return null;

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-brand">KreolCulture</div>

                <p className="sidebar-label">MENU</p>

                <a
                    href="/dashboard"
                    className={`sidebar-link ${!isStoriesPage && !isStoryDetailPage ? "active" : ""}`}
                >
                    <span>▦</span> Dashboard
                </a>

                <a
                    href="/dashboard/stories"
                    className={`sidebar-link ${isStoriesPage || isStoryDetailPage ? "active" : ""}`}
                >
                    <span>▤</span> Explore Stories
                </a>

                <a href="/" className="sidebar-link">
                    <span>⌂</span> Website Home
                </a>

                <div className="sidebar-bottom">
                    <button onClick={handleLogout} className="sidebar-logout">
                        ↪ Logout
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-topbar">
                    <div>
                        <h2>
                            {isStoryDetailPage
                                ? "Story Details"
                                : isStoriesPage
                                ? "Explore Stories"
                                : "My Dashboard"}
                        </h2>
                        <p>Welcome back to your KreolCulture space.</p>
                    </div>

                    <div className="dashboard-user">
                        <div className="user-avatar">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>{user.name}</strong>
                            <small>Member</small>
                        </div>
                    </div>
                </header>

                {isStoryDetailPage ? (
                    <StoryDetail />
                ) : isStoriesPage ? (
                    <section className="dashboard-section">
                        <StoryFeed />
                    </section>
                ) : (
                    <>
                        <section className="dashboard-welcome">
                            <div>
                                <span className="welcome-tag">
                                    YOUR PERSONAL SPACE
                                </span>

                                <h1>Hello, {user.name}! 👋</h1>

                                <p>
                                    Welcome to KreolCulture. Explore stories,
                                    discover traditions and celebrate culture.
                                </p>

                                <a
                                    href="/dashboard/stories"
                                    className="dashboard-primary-btn"
                                >
                                    Explore Stories →
                                </a>
                            </div>

                            <div className="welcome-symbol">✦</div>
                        </section>

                        <section className="dashboard-section">
                            <h2>Quick Access</h2>

                            <div className="dashboard-cards">
                                <a
                                    href="/dashboard/stories"
                                    className="dashboard-card"
                                >
                                    <div className="card-icon">📚</div>
                                    <h3>Explore Stories</h3>
                                    <p>Read stories and discover culture.</p>
                                    <span>View stories →</span>
                                </a>

                                <a href="/" className="dashboard-card">
                                    <div className="card-icon">🌍</div>
                                    <h3>Discover KreolCulture</h3>
                                    <p>Visit the public website and explore.</p>
                                    <span>Visit website →</span>
                                </a>

                                <div className="dashboard-card">
                                    <div className="card-icon">👤</div>
                                    <h3>My Account</h3>
                                    <p>View your registered account details.</p>
                                    <span>Account information ↓</span>
                                </div>
                            </div>
                        </section>

                        <section className="account-panel">
                            <h2>Account Information</h2>

                            <div className="account-row">
                                <span>Full Name</span>
                                <strong>{user.name}</strong>
                            </div>

                            <div className="account-row">
                                <span>Email Address</span>
                                <strong>{user.email}</strong>
                            </div>

                            <div className="account-row">
                                <span>Account Status</span>
                                <span className="account-status">● Active</span>
                            </div>
                        </section>
                    </>
                )}

                <footer className="dashboard-footer">
                    © 2026 KreolCulture. Celebrating Stories and Culture.
                </footer>
            </main>
        </div>
    );
}

export default UserDashboard;
