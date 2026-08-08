const Blog = require("../models/Blog");
const fs = require("fs");
const path = require("path");

// Dashboard
const getDashboard = async (req, res) => {
    try {
        const blogs = await Blog.find()
            .sort({ createdAt: -1 })
            .limit(3);
        const totalPosts = await Blog.countDocuments();
        res.render("dashboard", {
            blogs,
            totalPosts
        });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Show all blogs
const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find()
            .sort({ createdAt: -1 });
        res.render("blogs", {
            blogs,
            pageTitle: "All Posts"
        });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Show add blog page
const getAddBlog = (req, res) => {
    res.render("add-blog");
};

// Create blog
const createBlog = async (req, res) => {
    try {
        const { title, description, issueDate } = req.body;
        if (!req.file) {
            return res.status(400).send("Please select a blog image");
        }
        await Blog.create({
            image: req.file.filename,
            title,
            description,
            issueDate
        });
        res.redirect("/blogs");
    } catch (error) {
        console.log(error);
        res.status(500).send("Error creating blog");
    }
};

// Show single blog
const getSingleBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send("Blog not found");
        }
        res.render("blog-details", {
            blog
        });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Show edit page
const getEditBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send("Blog not found");
        }
        res.render("edit-blog", {
            blog
        });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Update blog
const updateBlog = async (req, res) => {
    try {
        const {
            title,
            description,
            issueDate
        } = req.body;
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send("Blog not found");
        }
        // Update text fields
        blog.title = title;
        blog.description = description;
        blog.issueDate = issueDate;
        // Update image only if a new image was selected
        if (req.file) {
            blog.image = req.file.filename;
        }
        await blog.save();
        res.redirect("/blogs");
    } catch (error) {
        console.log(error);
        res.status(500).send("Error updating blog");
    }
};

// Delete blog
const deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send("Blog not found");
        }
        // Delete image from uploads folder
        if (blog.image) {
            const imagePath = path.join(
                __dirname,
                "..",
                "uploads",
                blog.image
            );
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }
        // Delete blog from MongoDB
        await Blog.findByIdAndDelete(req.params.id);
        res.redirect("/blogs");
    } catch (error) {
        console.log(error);
        res.status(500).send("Error deleting blog");
    }
};

const toggleBookmark = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).send("Blog not found");
        }
        blog.bookmarked = !blog.bookmarked;
        await blog.save();
        res.redirect("/blogs");
    } catch (error) {
        console.log(error);
        res.status(500).send("Bookmark error");
    }
};

const getBookmarks = async (req, res) => {
    try {
        const blogs = await Blog.find({
            bookmarked: true
        }).sort({
            createdAt: -1
        });
        res.render("bookmarks", {
            blogs
        });
    } catch (error) {
        console.log(error);
        res.status(500).send("Error loading bookmarks");
    }
};

module.exports = {
    getDashboard,
    getAllBlogs,
    getAddBlog,
    createBlog,
    getSingleBlog,
    getEditBlog,
    updateBlog,
    deleteBlog,
    toggleBookmark,
    getBookmarks
};