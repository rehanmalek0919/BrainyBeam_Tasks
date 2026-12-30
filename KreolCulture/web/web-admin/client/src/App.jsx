
import { useEffect, useState } from "react";
import "./App.css";

const API = "/api";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("userPanelToken") || ""
  );
  const [user, setUser] = useState(null);
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function request(url, options = {}) {
    const response = await fetch(`${API}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    return data;
  }

  async function loadStories() {
    try {
      const data = await request("/stories");
      setStories(data.stories || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadProfile() {
    try {
      const data = await request("/auth/me");
      const currentUser = data.user || data;

      if (currentUser.role === "admin") {
        logout();
        setError("Please use the Admin Panel for administrator accounts.");
        return;
      }

      setUser(currentUser);
      await loadStories();
    } catch (err) {
      localStorage.removeItem("userPanelToken");
      setToken("");
      setUser(null);
      setError(err.message);
    }
  }

  useEffect(() => {
    if (token) {
      loadProfile();
    }
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      const loggedUser = data.user;

      if (!loggedUser || loggedUser.role === "admin") {
        throw new Error(
          "This is an administrator account. Please use the Admin Panel."
        );
      }

      localStorage.setItem("userPanelToken", data.token);
      setToken(data.token);
      setUser(loggedUser);
      setError("");
      setPage("dashboard");

      const storyResponse = await fetch(`${API}/stories`);
      const storyData = await storyResponse.json();
      setStories(storyData.stories || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("userPanelToken");
    setToken("");
    setUser(null);
    setStories([]);
    setSelectedStory(null);
    setPage("dashboard");
  }

  async function openStory(story) {
    try {
      setError("");
      const data = await request(
        `/stories/${encodeURIComponent(story.slug)}`
      );
      setSelectedStory(data.story || data);
      setPage("story");
    } catch (err) {
      setError(err.message);
    }
  }

  if (!token || !user) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="brand-icon">K</div>
          <h1>KreolCulture</h1>
          <p className="login-subtitle">
            Welcome back! Sign in to your account.
          </p>

          {error && <div className="alert error">{error}</div>}

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button className="primary-btn login-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="login-footer">
            Celebrating Stories and Culture.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon small">K</div>
          <span>KreolCulture</span>
        </div>

        <p className="nav-heading">MENU</p>

        <button
          className={`nav-link ${page === "dashboard" ? "active" : ""}`}
          onClick={() => setPage("dashboard")}
        >
          <span>▦</span> Dashboard
        </button>

        <button
          className={`nav-link ${page === "stories" || page === "story" ? "active" : ""}`}
          onClick={() => {
            setPage("stories");
            loadStories();
          }}
        >
          <span>▤</span> Explore Stories
        </button>

        <button
          className={`nav-link ${page === "profile" ? "active" : ""}`}
          onClick={() => setPage("profile")}
        >
          <span>♙</span> My Profile
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user.name}</strong>
              <small>Member</small>
            </div>
          </div>

          <button className="logout-btn" onClick={logout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>
              {page === "dashboard" && "Dashboard"}
              {page === "stories" && "Explore Stories"}
              {page === "profile" && "My Profile"}
              {page === "story" && "Story Details"}
            </h2>
            <p>Welcome to your KreolCulture space.</p>
          </div>

          <div className="topbar-user">
            <div className="avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <span>{user.name}</span>
          </div>
        </header>

        {error && <div className="alert error">{error}</div>}

        {page === "dashboard" && (
          <>
            <section className="welcome-banner">
              <div>
                <p>YOUR CULTURE. YOUR STORIES.</p>
                <h1>Welcome back, {user.name}!</h1>
                <p>
                  Discover stories, explore culture and stay connected.
                </p>
                <button
                  className="banner-btn"
                  onClick={() => setPage("stories")}
                >
                  Explore Stories →
                </button>
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <span>Published Stories</span>
                <h2>{stories.length}</h2>
                <small>Available to explore</small>
              </div>

              <div className="stat-card">
                <span>Account Status</span>
                <h2 className="status-text">Active</h2>
                <small>Your account is active</small>
              </div>

              <div className="stat-card">
                <span>Account Role</span>
                <h2>User</h2>
                <small>Community member</small>
              </div>
            </section>

            <StorySection
              stories={stories.slice(0, 3)}
              onOpen={openStory}
              onViewAll={() => setPage("stories")}
            />
          </>
        )}

        {page === "stories" && (
          <StorySection
            stories={stories}
            onOpen={openStory}
            onViewAll={() => {}}
          />
        )}

        {page === "story" && selectedStory && (
          <article className="story-detail">
            <button
              className="back-btn"
              onClick={() => setPage("stories")}
            >
              ← Back to Stories
            </button>

            <p className="story-category">KREOLCULTURE STORY</p>
            <h1>{selectedStory.title}</h1>
            <p className="story-author">
              By {selectedStory.author || "KreolCulture"}
            </p>

            {selectedStory.summary && (
              <p className="story-summary">{selectedStory.summary}</p>
            )}

            <div className="story-content">
              {selectedStory.content}
            </div>
          </article>
        )}

        {page === "profile" && (
          <section className="profile-card">
            <div className="profile-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <h2>{user.name}</h2>
            <p>Your KreolCulture account information</p>

            <div className="profile-details">
              <div>
                <span>Full Name</span>
                <strong>{user.name}</strong>
              </div>
              <div>
                <span>Email Address</span>
                <strong>{user.email}</strong>
              </div>
              <div>
                <span>Account Role</span>
                <strong>{user.role || "user"}</strong>
              </div>
              <div>
                <span>Account Status</span>
                <strong className="status-text">Active</strong>
              </div>
            </div>
          </section>
        )}

        <footer className="panel-footer">
          © {new Date().getFullYear()} KreolCulture. All Rights Reserved.
        </footer>
      </main>
    </div>
  );
}

function StorySection({ stories, onOpen, onViewAll }) {
  return (
    <section className="stories-section">
      <div className="section-heading">
        <div>
          <h2>Latest Stories</h2>
          <p>Discover stories from our community.</p>
        </div>

        <button className="view-all-btn" onClick={onViewAll}>
          View All →
        </button>
      </div>

      {stories.length === 0 ? (
        <div className="empty-state">
          <h3>No stories available</h3>
          <p>Published stories will appear here.</p>
        </div>
      ) : (
        <div className="story-grid">
          {stories.map((story) => (
            <article className="story-card" key={story._id || story.slug}>
              <div className="story-card-image">✦</div>
              <div className="story-card-body">
                <span className="story-tag">STORY</span>
                <h3>{story.title}</h3>
                <p>
                  {story.summary ||
                    (story.content || "").slice(0, 120)}
                </p>
                <button onClick={() => onOpen(story)}>
                  Read Story →
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default App;
