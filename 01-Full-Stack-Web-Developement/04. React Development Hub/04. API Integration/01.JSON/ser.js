const express = require('express');
const app = express();
const PORT = 3000;
const userAuth = require('./auth');

    app.get('/users', userAuth, (req, res) => {
       return res.status(200).json({ message: 'User authenticated successfully' });
    });
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});