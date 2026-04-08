const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

const FILE = './data.json';

app.get('/api/data', (req, res) => {
    fs.readFile(FILE, (err, data) => {
        if (err) return res.json([]);
        res.json(JSON.parse(data || "[]"));
    });
});

app.post('/api/data', (req, res) => {
    const newData = req.body;

    fs.readFile(FILE, (err, data) => {
        let jsonData = [];
        if (!err && data.length > 0) {
            jsonData = JSON.parse(data);
        }

        jsonData.push(newData);

        fs.writeFile(FILE, JSON.stringify(jsonData, null, 2), () => {
            res.json({ message: "Saved" });
        });
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));