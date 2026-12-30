// Local development mock. Restart the server to reset the sample data.
function install(server) {
  let posts = [
    { id: 1, name: "Welcome", content: "Open this post to add a comment." },
  ];
  let nextId = 2;
  const comments = new Map([[1, []]]);
  server.middlewares.use("/api", async (req, res) => {
    const send = (status, data) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(data));
    };
    const match = req.url.match(/^\/posts(?:\/(\d+)(\/comments)?)?$/);
    if (!match) return send(404, { error: "Unknown endpoint" });
    const id = Number(match[1]);
    const post = posts.find((p) => p.id === id);
    if (match[1] && !post) return send(404, { error: "Post not found" });
    let body = "";
    for await (const part of req) {
      body += part;
      if (body.length > 50000) return send(413, { error: "Too large" });
    }
    let data;
    try {
      data = JSON.parse(body || "{}");
    } catch {
      return send(400, { error: "Invalid JSON" });
    }
    if (req.method === "GET")
      return send(200, match[2] ? comments.get(id) : post || posts);
    if (
      req.method === "POST" &&
      match[2] &&
      typeof data?.comment === "string" &&
      data.comment.trim()
    ) {
      const entry = { comment: data.comment.trim() };
      comments.get(id).push(entry);
      return send(201, entry);
    }
    if (post && !match[2] && req.method === "DELETE") {
      posts = posts.filter((p) => p.id !== id);
      comments.delete(id);
      return send(200, post);
    }
    if (
      typeof data?.name === "string" &&
      data.name.trim() &&
      typeof data.content === "string" &&
      data.content.trim()
    ) {
      const fields = { name: data.name.trim(), content: data.content.trim() };
      if (!post && req.method === "POST") {
        const entry = { id: nextId++, ...fields };
        posts.unshift(entry);
        comments.set(entry.id, []);
        return send(201, entry);
      }
      if (post && !match[2] && req.method === "PUT")
        return send(200, Object.assign(post, fields));
    }
    return send(400, { error: "Invalid request" });
  });
}
export default {
  plugins: [
    {
      name: "posts-mock",
      configureServer: install,
      configurePreviewServer: install,
    },
  ],
};
