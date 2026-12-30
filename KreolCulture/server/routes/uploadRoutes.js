const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
router.post(
    "/image",
    authMiddleware,
    upload.single("image"),
    (req, res) => {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }
        return res.status(201).json({
            success: true,
            message: "Image uploaded successfully",
            file: {
                filename: req.file.filename,
                path: `/uploads/${req.file.filename}`
            }
        });
    }
);
module.exports = router;