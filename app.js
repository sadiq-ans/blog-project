const express = require("express");
require("dotenv").config();
const path = require("path");
const methodOverride = require("method-override");
const connectDB = require("./config/db");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

// Connect MongoDB
connectDB();

// EJS
app.set("view engine", "ejs");
app.set(
    "views",
    path.join(__dirname, "views")
);

// Middleware
app.use(express.urlencoded({
    extended: true
}));
app.use(express.json());
app.use(methodOverride("_method"));

// Static files
app.use(
    express.static(
        path.join(__dirname, "public")
    )
);

// Uploaded images
app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);

// Routes
app.use("/", blogRoutes);

// 404
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(
        `Server running on http://localhost:${PORT}`
    );
});