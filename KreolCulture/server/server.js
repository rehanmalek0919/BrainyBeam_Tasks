const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const config = require("./config/config");
const storyRoutes = require("./routes/storyRoutes");
const authRoutes = require("./routes/auth");
const uploadRoutes = require("./routes/uploadRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const notificationRoutes = require("./routes/notificationRoutes");
const app = express();
// Common Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Static Files
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/stories", storyRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/notifications", notificationRoutes);

// Error Handler
app.use(errorMiddleware);
const PORT = config.port;
mongoose.connect(config.mongoUri)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });