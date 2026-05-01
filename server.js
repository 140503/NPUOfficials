const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.static('public'));

app.get('/api/officials', (req, res) => {
    const data = fs.readFileSync('data.json', 'utf8');
    res.json(JSON.parse(data));
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});