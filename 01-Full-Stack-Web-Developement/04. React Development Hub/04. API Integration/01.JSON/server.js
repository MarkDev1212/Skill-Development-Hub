const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
  { id: 1, name: 'Abebe Kebede', role: 'Staff' },
  { id: 2, name: 'Tigist Alemu', role: 'Partner' }
];

app.get('/users', (req, res) => {
  res.status(200).json(users);
});

app.post('/users', (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json({
    message: 'User created successfully',
    user: newUser
  });
});

app.put('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const updatedData = req.body;

  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updatedData };
    res.status(200).json({
      message: 'User updated successfully',
      user: users[userIndex]
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

app.delete('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const initialLength = users.length;
  
  users = users.filter(u => u.id !== userId);

  if (users.length < initialLength) {
    res.status(200).json({ message: 'User deleted successfully' });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
