import { useEffect, useState } from "react";
import "./App.css";

const API = "/api";

const emptyForm = {
  title: "",
  summary: "",
  content: "",
  author: "",
  status: "draft",
};

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("adminPanelToken") || ""
  );
  const [user, setUser] = useState(null);
  const [stories, setStories] = useState([]);
  const [page, setPage] = useState("dashboard");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  async function apiRequest(path, options = {}, authToken = token) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === false) {
      throw new Error(data.message || "Request failed.");
    }

    return data;
  }

  async function loadStories(authToken = token) {
    const data = await apiRequest("/stories/admin/all", {}, authToken);
    setStories(data.stories || []);
    return data.stories || [];
  }

  function logout(message = "") {
    localStorage.removeItem("adminPanelToken");
    setToken("");
    setUser(null);
    setStories([]);
    setPage("dashboard");
    setEditingId(null);
    setForm(emptyForm);
    setError(message);
    setNotice("");
  }

  async function verifySession(authToken) {
    try {
      const data = await apiRequest("/auth/me", {}, authToken);
      const currentUser = data.user || data;

      if (String(currentUser.role || "").toLowerCase() !== "admin") {
        logout("Access denied. Only administrators can use this panel.");
        return;
      }

      setUser(currentUser);
      await loadStories(authToken);
    } catch (err) {
      logout(err.message || "Your session has expired. Please sign in again.");
    }
  }

  useEffect(() => {
    if (token) {
      verifySession(token);
    }
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");

    try {
      const data = await apiRequest(
        "/auth/login",
        {
          method: "POST",
          body: JSON.stringify({ email, password }),
        },
        ""
      );

      const loggedUser = data.user;

      if (
        !loggedUser ||
        String(loggedUser.role || "").toLowerCase() !== "admin"
      ) {
        throw new Error(
          "Access denied. Please sign in with an administrator account."
        );
      }

      if (!data.token) {
        throw new Error("Login token was not received.");
      }

      localStorage.setItem("adminPanelToken", data.token);
      setToken(data.token);
      setUser(loggedUser);

      await loadStories(data.token);
      setPage("dashboard");
      setPassword("");
      setNotice("Welcome to the Admin Panel.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function startCreate() {
    setForm({
      ...emptyForm,
      author: user?.name || "KreolCulture",
    });
    setEditingId(null);
    setError("");
    setNotice("");
    setPage("create");
  }

  function startEdit(story) {
    setForm({
      title: story.title || "",
      summary: story.summary || "",
      content: story.content || "",
      author: story.author || user?.name || "KreolCulture",
      status: story.status || "draft",
    });
    setEditingId(story._id);
    setError("");
    setNotice("");
    setPage("edit");
  }

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function saveStory(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const isEditing = Boolean(editingId);
      const path = isEditing
        ? `/stories/${editingId}`
        : "/stories";

      await apiRequest(path, {
        method: isEditing ? "PUT" : "POST",
        body: JSON.stringify(form),
      });

      await loadStories();
      setPage("stories");
      setEditingId(null);
      setForm(emptyForm);
      setNotice(isEditing ? "Story updated successfully." : "Story created successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteStory(story) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${story.title}"?`
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    try {
      await apiRequest(`/stories/${story._id}`, {
        method: "DELETE",
      });

      await loadStories();
      setNotice("Story deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function refreshStories() {
    setError("");
    setNotice("");

    try {
      await loadStories();
      setNotice("Stories refreshed.");
    } catch (err) {
      setError(err.message);
    }
  }

  const publishedCount = stories.filter(
    (story) => story.status === "published"
  ).length;

  const draftCount = stories.filter(
    (story) => story.status === "draft"
  ).length;

  const filteredStories = stories.filter((story) => {
    const value = search.toLowerCase();
    return (
      (story.title || "").toLowerCase().includes(value) ||
      (story.author || "").toLowerCase().includes(value) ||
      (story.status || "").toLowerCase().includes(value)
    );
  });

  if (!token || !user) {
    return (
      <main className="admin-login-page">
        <section className="admin-login-card">
          <div className="admin-logo">K</div>
          <span className="login-eyebrow">KREOLCULTURE MANAGEMENT</span>
          <h1>Admin Portal</h1>
          <p className="login-description">
            Sign in to manage stories and community content.
          </p>

          {error && <div className="alert error">{error}</div>}

          <form onSubmit={handleLogin}>
            <label htmlFor="admin-email">Email Address</label>
            <input
              id="admin-email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
              required
            />

            <label htmlFor="admin-password">Password</label>
            <div className="admin-password-field">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button className="admin-primary-btn login-submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In to Admin Panel"}
            </button>
          </form>

          <p className="login-security-note">
            Restricted access · Administrator accounts only
          </p>
          <p className="login-footer">
            © {new Date().getFullYear()} KreolCulture. All rights reserved.
          </p>
        </section>
      </main>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-logo small">K</div>
          <div>
            <strong>KreolCulture</strong>
            <span>ADMINISTRATION</span>
          </div>
        </div>

        <div className="admin-nav-label">WORKSPACE</div>

        <button
          className={`admin-nav-link ${page === "dashboard" ? "active" : ""}`}
          onClick={() => {
            setPage("dashboard");
            setError("");
            setNotice("");
          }}
        >
          <span>▦</span> Dashboard
        </button>

        <button
          className={`admin-nav-link ${
            page === "stories" || page === "create" || page === "edit"
              ? "active"
              : ""
          }`}
          onClick={() => {
            setPage("stories");
            setError("");
            setNotice("");
            loadStories();
          }}
        >
          <span>▤</span> Manage Stories
        </button>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-user">
            <div className="admin-avatar">
              {user.name?.charAt(0).toUpperCase() || "A"}
            </div>
            <div className="admin-user-info">
              <strong>{user.name}</strong>
              <span>Administrator</span>
            </div>
          </div>
          <button className="admin-logout-btn" onClick={() => logout()}>
            ↪ Sign Out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <div className="admin-breadcrumb">KreolCulture / Admin</div>
            <h1>
              {page === "dashboard" && "Dashboard"}
              {page === "stories" && "Story Management"}
              {page === "create" && "Create New Story"}
              {page === "edit" && "Edit Story"}
            </h1>
          </div>

          <div className="admin-topbar-profile">
            <div className="admin-avatar">
              {user.name?.charAt(0).toUpperCase() || "A"}
            </div>
            <div>
              <strong>{user.name}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        {error && <div className="alert error">{error}</div>}
        {notice && <div className="alert success">{notice}</div>}

        {page === "dashboard" && (
          <>
            <section className="admin-welcome">
              <div>
                <span>ADMINISTRATION OVERVIEW</span>
                <h2>Welcome back, {user.name}!</h2>
                <p>
                  Manage your community stories and keep KreolCulture updated.
                </p>
                <button className="admin-primary-btn" onClick={startCreate}>
                  + Create New Story
                </button>
              </div>
              <div className="welcome-decoration">K</div>
            </section>

            <section className="admin-stats-grid">
              <StatCard
                label="Total Stories"
                value={stories.length}
                detail="All stories"
                symbol="▤"
              />
              <StatCard
                label="Published Stories"
                value={publishedCount}
                detail="Visible to visitors"
                symbol="✓"
              />
              <StatCard
                label="Draft Stories"
                value={draftCount}
                detail="Not publicly visible"
                symbol="✎"
              />
            </section>

            <section className="admin-content-card">
              <div className="admin-section-heading">
                <div>
                  <h2>Recent Stories</h2>
                  <p>Latest stories in your content library.</p>
                </div>
                <button
                  className="admin-outline-btn"
                  onClick={() => setPage("stories")}
                >
                  View All Stories
                </button>
              </div>
              <StoryTable
                stories={stories.slice(0, 5)}
                onEdit={startEdit}
                onDelete={deleteStory}
              />
            </section>
          </>
        )}

        {page === "stories" && (
          <section className="admin-content-card">
            <div className="admin-section-heading">
              <div>
                <h2>All Stories</h2>
                <p>Create, update and manage your published stories and drafts.</p>
              </div>
              <button className="admin-primary-btn" onClick={startCreate}>
                + Add Story
              </button>
            </div>

            <div className="admin-table-toolbar">
              <input
                type="search"
                placeholder="Search by title, author or status..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button className="admin-outline-btn" onClick={refreshStories}>
                ↻ Refresh
              </button>
            </div>

            <StoryTable
              stories={filteredStories}
              onEdit={startEdit}
              onDelete={deleteStory}
            />
          </section>
        )}

        {(page === "create" || page === "edit") && (
          <section className="admin-content-card admin-editor-card">
            <div className="admin-section-heading">
              <div>
                <h2>{page === "edit" ? "Update Story" : "Story Information"}</h2>
                <p>
                  Fill in the details below and choose whether to publish or save as a draft.
                </p>
              </div>
            </div>

            <form className="admin-story-form" onSubmit={saveStory}>
              <div className="admin-form-group">
                <label htmlFor="story-title">Story Title *</label>
                <input
                  id="story-title"
                  name="title"
                  value={form.title}
                  onChange={updateForm}
                  placeholder="Enter story title"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="story-summary">Short Summary</label>
                <textarea
                  id="story-summary"
                  name="summary"
                  value={form.summary}
                  onChange={updateForm}
                  placeholder="Write a short introduction for this story"
                  rows="3"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="story-content">Story Content *</label>
                <textarea
                  id="story-content"
                  name="content"
                  value={form.content}
                  onChange={updateForm}
                  placeholder="Write the complete story here..."
                  rows="12"
                  required
                />
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label htmlFor="story-author">Author</label>
                  <input
                    id="story-author"
                    name="author"
                    value={form.author}
                    onChange={updateForm}
                    placeholder="Author name"
                  />
                </div>

                <div className="admin-form-group">
                  <label htmlFor="story-status">Publication Status</label>
                  <select
                    id="story-status"
                    name="status"
                    value={form.status}
                    onChange={updateForm}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-outline-btn"
                  onClick={() => {
                    setPage("stories");
                    setError("");
                  }}
                >
                  Cancel
                </button>
                <button className="admin-primary-btn" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : page === "edit"
                      ? "Save Changes"
                      : "Create Story"}
                </button>
              </div>
            </form>
          </section>
        )}

        <footer className="admin-footer">
          © {new Date().getFullYear()} KreolCulture · Admin Dashboard
        </footer>
      </main>
    </div>
  );
}

function StatCard({ label, value, detail, symbol }) {
  return (
    <article className="admin-stat-card">
      <div className="admin-stat-top">
        <span>{label}</span>
        <span className="admin-stat-symbol">{symbol}</span>
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function StoryTable({ stories, onEdit, onDelete }) {
  if (!stories.length) {
    return (
      <div className="admin-empty-state">
        <div>▤</div>
        <h3>No stories found</h3>
        <p>Create a new story or change your search.</p>
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-story-table">
        <thead>
          <tr>
            <th>Story</th>
            <th>Author</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stories.map((story) => (
            <tr key={story._id}>
              <td>
                <strong className="admin-story-title">{story.title}</strong>
                <span className="admin-story-summary">
                  {story.summary || "No summary added"}
                </span>
              </td>
              <td>{story.author || "KreolCulture"}</td>
              <td>
                <span
                  className={`admin-status ${
                    story.status === "published" ? "published" : "draft"
                  }`}
                >
                  {story.status || "draft"}
                </span>
              </td>
              <td>
                {story.created_at
                  ? new Date(story.created_at).toLocaleDateString()
                  : "—"}
              </td>
              <td>
                <div className="admin-action-buttons">
                  <button
                    className="admin-edit-btn"
                    onClick={() => onEdit(story)}
                  >
                    Edit
                  </button>
                  <button
                    className="admin-delete-btn"
                    onClick={() => onDelete(story)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
