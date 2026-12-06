// All calls to the Java server are here
const BASE_URL = "https://placement-backend-cd3a.onrender.com/api";

const request = async (path, method, body) => {
  const options = {
    method: method,
    headers: { "Content-Type": "application/json" },
  };

  if (body) {
    options.body = JSON.stringify(body); // JS object -> text
  }

  const response = await fetch(BASE_URL + path, options);

  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }

  if (method === "DELETE") {
    return null;
  }

  return await response.json(); // text -> JS object
};

// Use it like: api.getAll("/students")
const api = {
  getAll: (path) => request(path, "GET"),
  create: (path, data) => request(path, "POST", data),
  update: (path, id, data) => request(path + "/" + id, "PUT", data),
  remove: (path, id) => request(path + "/" + id, "DELETE"),
};

export default api;