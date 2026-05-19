const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // PUT /items/:id
  const match = url.match(/^\/items\/(\d+)$/);

  if (method === "PUT" && match) {
    const id = Number(match[1]);

    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const updates = JSON.parse(body);

        const fileData = fs.readFileSync("./data.json", "utf-8");
        const items = JSON.parse(fileData);

        const index = items.findIndex(item => item.id === id);

        if (index === -1) {
          res.writeHead(404, {
            "Content-Type": "application/json",
          });
          return res.end(JSON.stringify({ error: "Not found" }));
        }

        // update item
        items[index] = {
          ...items[index],
          ...updates,
          id // ensure id cannot be overwritten
        };

        fs.writeFileSync("./data.json", JSON.stringify(items, null, 2));

        res.writeHead(200, {
          "Content-Type": "application/json",
        });

        res.end(JSON.stringify(items[index]));
      } catch (err) {
        res.writeHead(400, {
          "Content-Type": "application/json",
        });

        res.end(JSON.stringify({ error: "Invalid request" }));
      }
    });

    return;
  }

  // fallback
  res.writeHead(404, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});