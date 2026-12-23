const express = require("express");
const router = express.Router();
const Story = require("../models/Story");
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
        res.status(500).json({
            success: false,
            message: "Unable to fetch stories."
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
module.exports = router;