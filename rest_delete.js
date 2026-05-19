const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // DELETE /items/:id
  const match = url.match(/^\/items\/(\d+)$/);

  if (method === "DELETE" && match) {
    const id = Number(match[1]);

    try {
      const fileData = fs.readFileSync("./data.json", "utf-8");
      const items = JSON.parse(fileData);

      const index = items.findIndex(item => item.id === id);

      if (index === -1) {
        res.writeHead(404, {
          "Content-Type": "application/json",
        });
        return res.end(JSON.stringify({ error: "Not found" }));
      }

      // remove item
      items.splice(index, 1);

      fs.writeFileSync("./data.json", JSON.stringify(items, null, 2));

      res.writeHead(200, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify({ success: true }));
    } catch (err) {
      res.writeHead(500, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify({ error: "Server error" }));
    }

    return;
  }

  // fallback for all other routes
  res.writeHead(404, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});