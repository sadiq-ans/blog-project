const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const upload = require("../middleware/upload");

// Dashboard
router.get(
    "/",
    blogController.getDashboard
);

// Bookmarks
router.get(
    "/bookmarks",
    blogController.getBookmarks
);

// All Posts
router.get(
    "/blogs",
    blogController.getAllBlogs
);

// Add Blog
router.get(
    "/blogs/add",
    blogController.getAddBlog
);

// Create Blog
router.post(
    "/blogs/add",
    upload.single("image"),
    blogController.createBlog
);

// Single Blog
router.get(
    "/blogs/:id",
    blogController.getSingleBlog
);

// Edit Blog
router.get(
    "/blogs/:id/edit",
    blogController.getEditBlog
);

// Update Blog
router.put(
    "/blogs/:id",
    upload.single("image"),
    blogController.updateBlog
);

// Delete Blog
router.delete(
    "/blogs/:id",
    blogController.deleteBlog
);

// Bookmark
router.post(
    "/blogs/:id/bookmark",
    blogController.toggleBookmark
);

module.exports = router;