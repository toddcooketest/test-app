const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Test App</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        .container {
          text-align: center;
          padding: 2rem;
          background: rgba(255,255,255,0.1);
          border-radius: 16px;
          backdrop-filter: blur(10px);
        }
        h1 { margin: 0 0 1rem 0; }
        p { opacity: 0.9; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Hello from Test App!</h1>
        <p>Deployed on Container Platform</p>
        <p>Time: ${new Date().toISOString()}</p>
      </div>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
