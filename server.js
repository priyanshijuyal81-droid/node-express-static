const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  const filePath = path.join(__dirname, 'index.html');

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Internal Server Error: index.html not found');
    }
    res.setHeader('Content-Type', 'text/html');
    res.send(data);
  });
});

app.get('/style.css', (req, res) => {
  const filePath = path.join(__dirname, 'style.css');

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Internal Server Error: style.css not found');
    }
    res.setHeader('Content-Type', 'text/css');
    res.send(data);
  });
});

app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'Laptop' },
    { id: 2, name: 'Mouse' }
  ]);
});

app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});