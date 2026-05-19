const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // Only GET /items is allowed
  if (method === "GET" && url === "/items") {
    try {
      const data = fs.readFileSync("./data.json", "utf-8");

      res.writeHead(200, {
        "Content-Type": "application/json",
      });

      res.end(data);
    } catch (err) {
      res.writeHead(500, {
        "Content-Type": "application/json",
      });
      res.end(JSON.stringify({ error: "Cannot read data.json" }));
    }
    return;
  }

  // All other routes/methods
  res.writeHead(404, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});