const http = require("http");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "users.json");

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  // 1) POST /user - Add user
  if (method === "POST" && url === "/user") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const data = JSON.parse(body || "{}");
      const users = JSON.parse(fs.readFileSync(filePath, "utf8") || "[]");

      const exists = users.find((u) => u.email === data.email);
      if (exists) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Email already exists." }));
      }

      const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name: data.name,
        age: data.age,
        email: data.email,
      };

      users.push(newUser);
      fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User added successfully." }));
    });
  }

  // 2) PATCH /user/:id - Update user
  else if (method === "PATCH" && url.startsWith("/user/")) {
    const id = Number(url.split("/")[2]);
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const data = JSON.parse(body || "{}");
      const users = JSON.parse(fs.readFileSync(filePath, "utf8") || "[]");
      const user = users.find((u) => u.id === id);

      if (!user) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "User ID not found." }));
      }

      if (data.name !== undefined) user.name = data.name;
      if (data.age !== undefined) user.age = data.age;
      if (data.email !== undefined) user.email = data.email;

      fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User age updated successfully." }));
    });
  }

  // 3) DELETE /user/:id - Delete user
  else if (method === "DELETE" && url.startsWith("/user/")) {
    const id = Number(url.split("/")[2]);
    const users = JSON.parse(fs.readFileSync(filePath, "utf8") || "[]");
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "User ID not found." }));
    }

    users.splice(index, 1);
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "User deleted successfully." }));
  }

  // 4) GET /user - Get all users
  else if (method === "GET" && url === "/user") {
    const users = JSON.parse(fs.readFileSync(filePath, "utf8") || "[]");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  }

  // 5) GET /user/:id - Get user by ID
  else if (method === "GET" && url.startsWith("/user/")) {
    const id = Number(url.split("/")[2]);
    const users = JSON.parse(fs.readFileSync(filePath, "utf8") || "[]");
    const user = users.find((u) => u.id === id);

    if (!user) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found." }));
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
  }

  // Not found
  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not found" }));
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});