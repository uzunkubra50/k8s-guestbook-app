const http = require('http');
const fs = require('fs');
const path = require('path');
const redis = require('redis');

const hostname = '0.0.0.0';
const port = 3000;
const indexPath = path.join(__dirname, 'public', 'index.html');

// Redis client configuration
const redisHost = process.env.REDIS_HOST || 'localhost';
const redisPort = process.env.REDIS_PORT || 6379;
const client = redis.createClient({
  url: `redis://${redisHost}:${redisPort}`
});

client.on('error', (err) => console.error('Redis Client Error', err));
client.connect();

const server = http.createServer(async (req, res) => {
  if (req.url === '/messages' && req.method === 'GET') {
    // Fetch messages from Redis
    try {
      const messages = await client.lRange('guestbook', 0, -1);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(messages));
    } catch (err) {
      res.statusCode = 500;
      res.end('Error fetching messages');
    }
  } else if (req.url === '/messages' && req.method === 'POST') {
    // Save message to Redis
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', async () => {
      try {
        const { message } = JSON.parse(body);
        if (message) {
          await client.rPush('guestbook', message);
        }
        res.statusCode = 201;
        res.end('Message saved');
      } catch (err) {
        res.statusCode = 400;
        res.end('Invalid request');
      }
    });
  } else {
    // Default to serving index.html
    fs.readFile(indexPath, (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Internal Server Error');
      } else {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        res.end(data);
      }
    });
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
