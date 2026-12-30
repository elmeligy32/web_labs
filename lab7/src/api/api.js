const base = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
async function request(path, method = "GET", data) {
  const response = await fetch(base + path, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: JSON.stringify(data),
  });
  if (!response.ok)
    throw new Error(method + " " + path + " returned " + response.status);
  if (response.status === 204) return null;
  return response.headers.get("content-type")?.includes("json")
    ? response.json()
    : response.text();
}
export const getAllPosts = () => request("/posts");
export async function getPostDetails(id) {
  const [post, comments] = await Promise.all([
    request("/posts/" + id),
    request("/posts/" + id + "/comments"),
  ]);
  return { post, comments };
}
export const createNewPost = (data) => request("/posts", "POST", data);
export const createNewComment = (id, data) =>
  request("/posts/" + id + "/comments", "POST", data);
export const editPost = (id, data) => request("/posts/" + id, "PUT", data);
export const deletePost = (id) => request("/posts/" + id, "DELETE");
