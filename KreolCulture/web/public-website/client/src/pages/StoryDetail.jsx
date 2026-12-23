
import { useEffect, useState } from "react";
import { getStoryBySlug } from "../services/api";
import "./StoryDetail.css";

function StoryDetail() {
    const path = window.location.pathname;
    const slug = path.split("/").filter(Boolean).pop();

    const [story, setStory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getStoryBySlug(slug)
            .then(setStory)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [slug]);

    if (loading) {
        return <div className="story-detail-message">Loading story...</div>;
    }

    if (error || !story) {
        return (
            <div className="story-detail-message">
                <h2>Story not found</h2>
                <p>{error || "Story is unavailable."}</p>
                <a href="/stories">← Back to Stories</a>
            </div>
        );
    }

    return (
        <article className="story-detail-container">
            <a href="/dashboard/stories" className="story-back-link">
                ← Back to Stories
            </a>

            <header className="story-detail-header">
                <span className="story-detail-tag">
                    KREOLCULTURE • CULTURE & COMMUNITY
                </span>

                <h1>{story.title}</h1>

                <p>Written by {story.author || "KreolCulture"}</p>
            </header>

            <div className="story-detail-content">
                {story.content || story.body || story.description || story.summary ||
                    "Story content is not available yet."}
            </div>

            <div className="story-detail-bottom">
                Thank you for exploring stories with KreolCulture.
            </div>
        </article>
    );
}

export default StoryDetail;
