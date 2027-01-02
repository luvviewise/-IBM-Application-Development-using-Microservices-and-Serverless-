const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());

let data = [];

// Load the universities data from JSON file synchronously before starting the server
try {
    const jsonString = fs.readFileSync('UK_Universities.json', 'utf8'); // Synchronous read
    data = JSON.parse(jsonString);
    console.log("University data loaded successfully.");
} catch (err) {
    console.error("Error reading JSON file:", err);
}

// Route to get websites for colleges containing a specific name
app.get('/websites/:name', (req, res) => {
    if (!Array.isArray(data) || data.length === 0) {
        return res.status(500).json({ error: "University data is not available." });
    }

    const name = req.params.name.toLowerCase().trim(); // Case-insensitive search
    const matchingUniversities = data.filter(university => 
        university.name.toLowerCase().includes(name)
    );

    const webpages = matchingUniversities.flatMap(university => university.web_pages);

    res.json({ 
        searchQuery: req.params.name, 
        count: webpages.length, 
        Webpages: webpages 
    });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
