
import { useEffect, useMemo, useState } from "react";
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
  const [search, setSearch] = useState("");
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
    const data = await request("/stories");
    setStories(data.stories || []);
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
    if (token) loadProfile();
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
          "Administrator accounts must use the Admin Panel."
        );
      }

      localStorage.setItem("userPanelToken", data.token);
      setToken(data.token);
      setUser(loggedUser);

      const storyResponse = await fetch(`${API}/stories`);
      const storyData = await storyResponse.json();
      setStories(storyData.stories || []);
      setPage("dashboard");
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
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredStories = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return stories;

    return stories.filter((story) =>
      [
        story.title,
        story.summary,
        story.content,
        story.author,
        story.category,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [stories, search]);

  if (!token || !user) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="brand-icon">K</div>
          <span className="eyebrow">WELCOME TO KREOLCULTURE</span>
          <h1>Welcome Back!</h1>
          <p className="login-subtitle">
            Sign in to continue your cultural journey.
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

            <button
              className="primary-btn login-btn"
              disabled={loading}
            >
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

        <div className="nav-heading">MAIN MENU</div>

        <button
          className={`nav-link ${page === "dashboard" ? "active" : ""}`}
          onClick={() => setPage("dashboard")}
        >
          <span>⌂</span> Dashboard
        </button>

        <button
          className={`nav-link ${
            page === "stories" || page === "story" ? "active" : ""
          }`}
          onClick={() => {
            setPage("stories");
            setSearch("");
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
            <div className="user-mini-info">
              <strong>{user.name}</strong>
              <small>Community Member</small>
            </div>
          </div>

          <button className="logout-btn" onClick={logout}>
            ↪ Sign Out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">KREOLCULTURE / MEMBER AREA</div>
            <h2>
              {page === "dashboard" && "Dashboard"}
              {page === "stories" && "Explore Stories"}
              {page === "profile" && "My Profile"}
              {page === "story" && "Story Details"}
            </h2>
            <p>
              {page === "dashboard" && "Your personal cultural space."}
              {page === "stories" && "Discover stories from our community."}
              {page === "profile" && "Manage your account information."}
              {page === "story" && "Read and enjoy our community stories."}
            </p>
          </div>

          <div className="topbar-user">
            <div className="avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user.name}</strong>
              <small>Member Account</small>
            </div>
          </div>
        </header>

        {error && <div className="alert error">{error}</div>}

        {page === "dashboard" && (
          <>
            <section className="welcome-banner">
              <div className="banner-content">
                <span className="banner-label">
                  YOUR CULTURE. YOUR STORIES.
                </span>
                <h1>Welcome back, {user.name}!</h1>
                <p>
                  Discover inspiring stories, explore traditions and
                  connect with our cultural community.
                </p>
                <button
                  className="banner-btn"
                  onClick={() => setPage("stories")}
                >
                  Explore Stories <span>→</span>
                </button>
              </div>
                <div className="banner-decoration">✦</div>
            </section>

            <section className="stats-grid">
              <StatCard
                icon="▤"
                title="Published Stories"
                value={stories.length}
                description="Stories available to read"
              />
              <StatCard
                icon="✓"
                title="Account Status"
                value="Active"
                description="Your account is active"
                green
              />
              <StatCard
                icon="♙"
                title="Account Role"
                value="Member"
                description="Community account"
              />
            </section>

            <StorySection
              stories={stories.slice(0, 3)}
              onOpen={openStory}
              onViewAll={() => setPage("stories")}
              dashboard
            />
          </>
        )}

        {page === "stories" && (
          <>
            <section className="stories-intro">
              <div>
                <span className="eyebrow">OUR COMMUNITY LIBRARY</span>
                <h1>Stories worth discovering.</h1>
                <p>
                  Explore culture, experiences and ideas shared by
                  our community.
                </p>
              </div>
              <div className="story-count">
                <strong>{stories.length}</strong>
                <span>Published Stories</span>
              </div>
            </section>

            <div className="story-toolbar">
              <div className="search-box">
                <span>⌕</span>
                <input
                  type="search"
                  placeholder="Search stories, authors or topics..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <span className="result-count">
                {filteredStories.length} stories found
              </span>
            </div>

            <StorySection
              stories={filteredStories}
              onOpen={openStory}
              onViewAll={() => setSearch("")}
              allStories
            />
          </>
        )}

        {page === "story" && selectedStory && (
          <article className="article-page">
            <button
              className="back-btn"
              onClick={() => setPage("stories")}
            >
              ← Back to all stories
            </button>

            <div className="article-cover">
              <span>KREOLCULTURE JOURNAL</span>
              <div>✦</div>
            </div>

            <div className="article-inner">
              <span className="eyebrow">COMMUNITY STORY</span>
              <h1>{selectedStory.title}</h1>

              <div className="article-meta">
                <span>By {selectedStory.author || "KreolCulture"}</span>
                <span>
                  {formatDate(
                    selectedStory.created_at || selectedStory.createdAt
                  )}
                </span>
              </div>

              {selectedStory.summary && (
                <p className="article-summary">
                  {selectedStory.summary}
                </p>
              )}

              <div className="article-content">
                {selectedStory.content}
              </div>

              <div className="article-end">
                <span>✦</span>
                <p>Thank you for being part of KreolCulture.</p>
                <button onClick={() => setPage("stories")}>
                  Discover More Stories →
                </button>
              </div>
            </div>
          </article>
        )}

        {page === "profile" && (
          <section className="profile-page">
            <div className="profile-heading">
              <div>
                <span className="eyebrow">ACCOUNT SETTINGS</span>
                <h1>My Profile</h1>
                <p>Your personal account information.</p>
              </div>
              <span className="active-badge">● Active Account</span>
            </div>

            <div className="profile-card">
              <div className="profile-cover"></div>
              <div className="profile-main">
                <div className="profile-avatar">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <h2>{user.name}</h2>
                <p>Community Member</p>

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
              </div>
            </div>
          </section>
        )}

        <footer className="panel-footer">
          <span>© {new Date().getFullYear()} KreolCulture</span>
          <span>Celebrating Stories and Culture.</span>
        </footer>
      </main>
    </div>
  );
}

function StatCard({ icon, title, value, description, green }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-icon">{icon}</span>
        <span>{title}</span>
      </div>
      <h2 className={green ? "status-text" : ""}>{value}</h2>
      <small>{description}</small>
    </div>
  );
}

function StorySection({
  stories,
  onOpen,
  onViewAll,
  dashboard,
  allStories,
}) {
  return (
    <section className="stories-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            {dashboard ? "HANDPICKED FOR YOU" : "COMMUNITY LIBRARY"}
          </span>
          <h2>{allStories ? "All Published Stories" : "Latest Stories"}</h2>
          <p>Discover stories from our community.</p>
        </div>

        {dashboard && (
          <button className="view-all-btn" onClick={onViewAll}>
            View All Stories →
          </button>
        )}

        {allStories && (
          <button className="view-all-btn" onClick={onViewAll}>
            Clear Search
          </button>
        )}
      </div>

      {stories.length === 0 ? (
        <div className="empty-state">
          <div>▤</div>
          <h3>No stories found</h3>
          <p>Try another search or check back later for new stories.</p>
        </div>
      ) : (
        <div className="story-grid">
          {stories.map((story, index) => (
            <article
              className={`story-card story-theme-${index % 3}`}
              key={story._id || story.slug}
            >
              <div className="story-card-image">
                <span className="cover-label">KREOLCULTURE</span>
                <span className="cover-symbol">✦</span>
                <span className="cover-bottom">STORIES & CULTURE</span>
              </div>

              <div className="story-card-body">
                <div className="story-card-meta">
                  <span>COMMUNITY STORY</span>
                  <span>
                    {formatDate(story.created_at || story.createdAt)}
                  </span>
                </div>

                <h3>{story.title}</h3>

                <p className="story-description">
                  {story.summary ||
                    (story.content || "").slice(0, 125) ||
                    "Discover this story from our community."}
                </p>

                <div className="story-card-footer">
                  <span>
                    By {story.author || "KreolCulture"}
                  </span>
                  <button onClick={() => onOpen(story)}>
                    Read Story →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function formatDate(value) {
  if (!value) return "Community Story";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Community Story";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default App;
