const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // Only GET requests
  if (method === "GET") {
    // match /items/:id
    const match = url.match(/^\/items\/(\d+)$/);

    if (match) {
      const id = Number(match[1]);

      try {
        const data = fs.readFileSync("./data.json", "utf-8");
        const items = JSON.parse(data);

        const item = items.find((el) => el.id === id);

        if (item) {
          res.writeHead(200, {
            "Content-Type": "application/json",
          });
          res.end(JSON.stringify(item));
        } else {
          res.writeHead(404, {
            "Content-Type": "application/json",
          });
          res.end(JSON.stringify({ error: "Not found" }));
        }
      } catch (err) {
        res.writeHead(500, {
          "Content-Type": "application/json",
        });
        res.end(JSON.stringify({ error: "Cannot read data.json" }));
      }

      return;
    }
  }

  // fallback for all other routes/methods
  res.writeHead(404, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});