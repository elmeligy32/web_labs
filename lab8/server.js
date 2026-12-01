const express = require("express");
const app = express();

app.use(express.json());

let posts = [];
let nextId = 1;

// Get all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// Add a post
app.post("/posts", (req, res) => {
    const post = {
        id: nextId++,
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    posts.push(post);
    res.status(201).json(post);
});

// Edit a post
app.put("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    post.title = req.body.title;
    post.content = req.body.content;

    res.json(post);
});

// Delete a post
app.delete("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    posts = posts.filter(p => p.id != req.params.id);
    res.send("Post deleted");
});

// Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    post.comments.push(req.body.comment);
    res.status(201).send("Comment added");
});

// Get comments of a post
app.get("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post.comments);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
