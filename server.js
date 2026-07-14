const http = require('http');

const PORT = 5000;

// Reusable Navigation Bar
const navBar = `
  <nav>
    <a href="/">Home</a> | 
    <a href="/about">About</a> | 
    <a href="/contact">Contact</a>
  </nav>
  <hr>
`;

// Simple common style (inline, no external CSS needed)
const pageStyle = `
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 700px;
      margin: 40px auto;
      padding: 0 20px;
      color: #222;
    }
    nav a {
      text-decoration: none;
      color: #2c6fbb;
      font-weight: bold;
    }
    nav a:hover {
      text-decoration: underline;
    }
    h1 {
      color: #1a1a1a;
    }
  </style>
`;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  console.log(`${method} ${url}`);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (method === 'GET' && url === '/') {
    res.statusCode = 200;
    res.end(`
      <html>
        <head><title>Home Page</title>${pageStyle}</head>
        <body>
          ${navBar}
          <h1>Welcome to the Home Page</h1>
          <p>This is the homepage of our simple Node.js HTTP server built using the core 'http' module. No frameworks, no external libraries — just pure Node.js.</p>
        </body>
      </html>
    `);
  } 
else if (method === 'GET' && url === '/about') {
    res.statusCode = 200;
    res.end(`
      <html>
        <head><title>About Page</title>${pageStyle}</head>
        <body>
          ${navBar}
          <h1>About Us</h1>
          <p>This project demonstrates how to create a basic HTTP server in Node.js without using Express. It handles routing, HTML responses, and error handling manually using the built-in 'http' module.</p>
        </body>
      </html>
    `);
  } 
else if (method === 'GET' && url === '/contact') {
    res.statusCode = 200;
    res.end(`
      <html>
        <head><title>Contact Page</title>${pageStyle}</head>
        <body>
          ${navBar}
          <h1>Contact Us</h1>
          <p>Have questions or feedback? Feel free to reach out to us at: <strong>contact@example.com</strong></p>
        </body>
      </html>
    `);
  } 
  {
    res.statusCode = 404;
    res.end(`
      <html>
        <head><title>404 Not Found</title>${pageStyle}</head>
        <body>
          ${navBar}
          <h1>404 - Page Not Found</h1>
          <p>Sorry, the page you are looking for (<strong>${url}</strong>) does not exist on this server.</p>
        </body>
      </html>
    `);
  }
});