
const mongoose = require("mongoose");

const storySchema = new mongoose.Schema(
    {
        legacyId: {
            type: Number,
            required: true,
            unique: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        slug: {
            type: String,
            required: true,
            unique: true
        },
        summary: {
            type: String,
            default: ""
        },
        content: {
            type: String,
            required: true
        },
        author: {
            type: String,
            default: "KreolCulture"
        },
        status: {
            type: String,
            enum: ["published", "draft"],
            default: "draft"
        },
        created_at: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Story", storySchema);
