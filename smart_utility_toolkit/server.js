const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    res.end("Welcome to Node Server");
  } else if (req.url == "/about") {
    res.end("This is About Page");
  } else if (req.url == "/contact") {
    res.end("This is Contact Page");
  } else {
    res.end("This is 404 Page Not Found");
  }
});

server.listen(8080, () => {
  console.log("server running at portal 8080");
});