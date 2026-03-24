const http = require('http');

const server = http.createServer((req, res) => {
  // Set the response HTTP header with HTTP status and Content type
  res.setHeader('Content-Type', 'text/plain');

  // Route handling
  if (req.url === '/') {
    res.statusCode = 200;
    res.end('Hello Server! Welcome to the home page.\n');
  } else if (req.url === '/about') {
    res.statusCode = 200;
    res.end('This is the About page. Here is some information.\n');
  } else if (req.url === '/api') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Hello from the API route!' }));
  } else {
    // 404 Not Found for any other route
    res.statusCode = 404;
    res.end('404 Not Found - The requested route does not exist.\n');
  }
});

const PORT = 3000;
const HOST = '127.0.0.1';

// Step 3: Listen on the specified port and host
server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}/`);
  console.log('Available routes:');
  console.log('  - http://127.0.0.1:3000/');
  console.log('  - http://127.0.0.1:3000/about');
  console.log('  - http://127.0.0.1:3000/api');
});
