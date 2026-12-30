const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");
const authMiddleware = require("../middleware/authMiddleware");
router.get("/", authMiddleware, async (req, res, next) => {
    try {
        const notifications = await Notification.find({
            user: req.user.id
        }).sort({ createdAt: -1 });
        res.json({
            success: true,
            notifications
        });
    } catch (error) {
        next(error);
    }
});
router.post("/", authMiddleware, async (req, res, next) => {
    try {
        const { title, message } = req.body || {};
        if (!title || !message) {
            return res.status(400).json({
                success: false,
                message: "Title and message are required"
            });
        }
        const notification = await Notification.create({
            user: req.user.id,
            title,
            message
        });
        res.status(201).json({
            success: true,
            message: "Notification created successfully",
            notification
        });
    } catch (error) {
        next(error);
    }
});
router.patch("/:id/read", authMiddleware, async (req, res, next) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            { isRead: true },
            { new: true }
        );
        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }
        res.json({
            success: true,
            message: "Notification marked as read",
            notification
        });
    } catch (error) {
        next(error);
    }
});
module.exports = router;