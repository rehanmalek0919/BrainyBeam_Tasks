const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
require("dotenv").config();
const Story = require("../models/Story");
async function importStories() {
    try {
        const filePath = path.join(
            __dirname,
            "../data/stories-export.json"
        );
        const stories = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );
        if (!Array.isArray(stories)) {
            throw new Error("Invalid story JSON format.");
        }
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected!");
        for (const story of stories) {
            await Story.updateOne(
                { legacyId: story.id },
                {
                    $set: {
                        legacyId: story.id,
                        title: story.title,
                        slug: story.slug,
                        summary: story.summary,
                        content: story.content,
                        author: story.author,
                        status: story.status,
                        created_at: story.created_at
                    }
                },
                { upsert: true }
            );
        }
        console.log("Story migration completed!");
        console.log("Total stories processed:", stories.length);
        const total = await Story.countDocuments();
        console.log("Total stories in MongoDB:", total);
    } catch (error) {
        console.error("Migration error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}
importStories();