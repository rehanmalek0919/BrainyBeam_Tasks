const express = require("express");
const router = express.Router();

const Story = require("../models/Story");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
function generateSlug(title) {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}
router.get("/", async (req, res) => {
    try {
        const stories = await Story.find({ status: "published" })
            .sort({ created_at: -1 })
            .select("-__v")
            .lean();

        res.status(200).json({
            success: true,
            count: stories.length,
            stories
        });
    } catch (error) {
        console.error("Story feed error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to fetch stories."
        });
    }
});
router.get("/admin/all", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const stories = await Story.find()
            .sort({ created_at: -1 })
            .select("-__v")
            .lean();

        res.status(200).json({
            success: true,
            count: stories.length,
            stories
        });
    } catch (error) {
        console.error("Admin stories error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch all stories."
        });
    }
});
router.get("/:slug", async (req, res) => {
    try {
        const story = await Story.findOne({
            slug: req.params.slug,
            status: "published"
        }).select("-__v").lean();

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found."
            });
        }

        res.status(200).json({
            success: true,
            story
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch story."
        });
    }
});
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { title, summary, content, author, status } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required."
            });
        }

        const slug = generateSlug(title);

        if (!slug) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid title."
            });
        }

        const existingStory = await Story.findOne({ slug });

        if (existingStory) {
            return res.status(409).json({
                success: false,
                message: "A story with this title already exists."
            });
        }

        if (status && !["published", "draft"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid story status."
            });
        }

        const lastStory = await Story.findOne().sort({ legacyId: -1 });
        const legacyId = lastStory ? lastStory.legacyId + 1 : 1;

        const story = await Story.create({
            legacyId,
            title: title.trim(),
            slug,
            summary: summary || "",
            content,
            author: author || req.user.name,
            status: status || "draft",
            created_at: new Date().toISOString()
        });

        res.status(201).json({
            success: true,
            message: "Story created successfully.",
            story
        });
    } catch (error) {
        console.error("Create story error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to create story."
        });
    }
});

// PUT: Update story (Admin only)
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const story = await Story.findById(req.params.id);

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found."
            });
        }

        const { title, summary, content, author, status } = req.body;

        if (title !== undefined) {
            if (!title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Title cannot be empty."
                });
            }

            story.title = title.trim();
            story.slug = generateSlug(title);
        }

        if (summary !== undefined) story.summary = summary;
        if (content !== undefined) {
            if (!content.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Content cannot be empty."
                });
            }
            story.content = content;
        }

        if (author !== undefined) story.author = author;

        if (status !== undefined) {
            if (!["published", "draft"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid story status."
                });
            }
            story.status = status;
        }

        const duplicate = await Story.findOne({
            slug: story.slug,
            _id: { $ne: story._id }
        });

        if (duplicate) {
            return res.status(409).json({
                success: false,
                message: "Another story already uses this title."
            });
        }

        await story.save();

        res.status(200).json({
            success: true,
            message: "Story updated successfully.",
            story
        });
    } catch (error) {
        console.error("Update story error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to update story."
        });
    }
});

// DELETE: Delete story (Admin only)
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const story = await Story.findByIdAndDelete(req.params.id);

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Story deleted successfully."
        });
    } catch (error) {
        console.error("Delete story error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to delete story."
        });
    }
});

module.exports = router;
