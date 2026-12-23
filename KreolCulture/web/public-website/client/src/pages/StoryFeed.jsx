
import { useEffect, useState } from "react";
import { getStories } from "../services/api";
import "./StoryFeed.css";

function StoryFeed() {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        getStories()
            .then((data) => {
                setStories(data);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const filteredStories = stories.filter((story) =>
        `${story.title} ${story.summary} ${story.author}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <section className="stories-container">

            <div className="stories-hero">
                <div>
                    <span className="stories-tag">
                        KREOLCULTURE COLLECTION
                    </span>
                    <h1>Explore Stories</h1>
                    <p>
                        Discover inspiring stories, rich traditions,
                        and the beauty of culture and community.
                    </p>
                </div>

                <div className="stories-hero-icon">✦</div>
            </div>

            <div className="stories-heading">
                <div>
                    <h2>Discover Our Stories</h2>
                    <p>Explore our latest cultural collections.</p>
                </div>

                <div className="stories-count">
                    {stories.length} Stories
                </div>
            </div>

            <div className="stories-search">
                <span>⌕</span>
                <input
                    type="text"
                    placeholder="Search stories by title, author or topic..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading && (
                <div className="stories-message">
                    <div className="stories-spinner"></div>
                    <p>Loading beautiful stories...</p>
                </div>
            )}

            {error && (
                <div className="stories-error">
                    <h3>Unable to load stories</h3>
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()}>
                        Try Again
                    </button>
                </div>
            )}

            {!loading && !error && (
                <>
                    {filteredStories.length > 0 ? (
                        <div className="stories-grid">
                            {filteredStories.map((story, index) => (
                                <article
                                    className="story-card"
                                    key={story._id}
                                >
                                    <div className="story-card-banner">
                                        <span className="story-number">
                                            STORY {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span className="story-decoration">
                                            ✦
                                        </span>
                                    </div>

                                    <div className="story-card-content">
                                        <span className="story-category">
                                            CULTURE & COMMUNITY
                                        </span>

                                        <h3>{story.title}</h3>

                                        <p className="story-summary">
                                            {story.summary ||
                                                "Discover more about this cultural story and its meaning."}
                                        </p>

                                        <div className="story-card-footer">
                                            <div className="story-author">
                                                <div className="author-avatar">
                                                    {story.author
                                                        ?.charAt(0)
                                                        .toUpperCase() || "K"}
                                                </div>
                                                <div>
                                                    <small>Written by</small>
                                                    <strong>
                                                        {story.author || "KreolCulture"}
                                                    </strong>
                                                </div>
                                            </div>

                                           <a href={`/stories/${story.slug}`}>
                                            Read More →
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="stories-empty">
                            <div>📚</div>
                            <h3>No stories found</h3>
                            <p>
                                Try searching with another title or keyword.
                            </p>
                        </div>
                    )}
                </>
            )}

        </section>
    );
}

export default StoryFeed;
