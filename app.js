// Simple Node.js demo app
const http = require('http');
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello from Node.js demo app!\n');
}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});