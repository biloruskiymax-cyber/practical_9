const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // POST /items
  if (method === "POST" && url === "/items") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const newItem = JSON.parse(body);

        const fileData = fs.readFileSync("./data.json", "utf-8");
        const items = JSON.parse(fileData);

        items.push(newItem);

        fs.writeFileSync("./data.json", JSON.stringify(items, null, 2));

        res.writeHead(201, {
          "Content-Type": "application/json",
        });

        res.end(JSON.stringify(newItem));
      } catch (err) {
        res.writeHead(400, {
          "Content-Type": "application/json",
        });

        res.end(JSON.stringify({ error: "Invalid request" }));
      }
    });

    return;
  }

  // fallback for other routes/methods
  res.writeHead(404, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});