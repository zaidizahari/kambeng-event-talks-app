const express = require('express');
const path = require('path');
const { scheduledTalks } = require('./data'); // Import the scheduled talks

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (including index.html eventually)
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get the full schedule
app.get('/api/schedule', (req, res) => {
    res.json(scheduledTalks);
});

// API endpoint to get unique categories
app.get('/api/categories', (req, res) => {
    const categories = new Set();
    scheduledTalks.forEach(talk => {
        talk.category.forEach(cat => categories.add(cat));
    });
    res.json(Array.from(categories));
});

// Catch-all to serve index.html for any other requests (SPA-like behavior)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
