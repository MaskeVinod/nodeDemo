const http = require('http');

let users = []; // In-memory data store
let idCounter = 1;

const server = http.createServer((req, res) => {
  // Enable JSON response
  res.setHeader('Content-Type', 'application/json');

  // Parse URL and method
  const url = req.url;
  const method = req.method;

  // CREATE: POST /users
  if (url === '/users' && method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const newUser = JSON.parse(body);
      newUser.id = idCounter++;
      users.push(newUser);
      res.end(JSON.stringify({ message: 'User created', data: newUser }));
    });
  }

  // READ: GET /users
  else if (url === '/users' && method === 'GET') {
    res.end(JSON.stringify(users));
  }

  // UPDATE: PUT /users/:id
  else if (url.startsWith('/users/') && method === 'PUT') {
    const id = parseInt(url.split('/')[2]);
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const updatedData = JSON.parse(body);
      const userIndex = users.findIndex(u => u.id === id);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updatedData };
        res.end(JSON.stringify({ message: 'User updated', data: users[userIndex] }));
      } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: 'User not found' }));
      }
    });
  }

  // DELETE: DELETE /users/:id
  else if (url.startsWith('/users/') && method === 'DELETE') {
    const id = parseInt(url.split('/')[2]);
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
      users.splice(userIndex, 1);
      res.end(JSON.stringify({ message: 'User deleted' }));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ message: 'User not found' }));
    }
  }

  // DEFAULT: 404
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
