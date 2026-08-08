const mongoose = require("mongoose");
const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        image: {
            type: String,
            required: true
        },
        issueDate: {
            type: Date,
            required: true
        },
        bookmarked: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);
module.exports = mongoose.model("Blog", blogSchema);