const fs = require('fs');
const path = require('path');
const { scheduledTalks } = require('./data'); // Import the scheduled talks

const outputPath = path.join(__dirname, 'public', 'index.html');
const cssPath = path.join(__dirname, 'style.css');
const jsPath = path.join(__dirname, 'script.js');

// Read CSS and JS content
const cssContent = fs.readFileSync(cssPath, 'utf8');
const jsContent = fs.readFileSync(jsPath, 'utf8');

// The HTML template
const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>1-Day Tech Talk Event</title>
    <style>
        /* Embedded CSS */
        ${cssContent}
    </style>
</head>
<body>
    <div class="container">
        <h1>1-Day Tech Talk Event</h1>
        <h2>Schedule</h2>

        <div id="search-container">
            <label for="category-filter">Filter by Category:</label>
            <select id="category-filter">
                <option value="">All Categories</option>
                <!-- Options will be dynamically populated by JavaScript -->
            </select>
        </div>

        <div id="schedule-container">
            <!-- Talks will be dynamically loaded here -->
        </div>
    </div>

    <script>
        // Embedded JavaScript and data
        window.scheduledTalks = ${JSON.stringify(scheduledTalks, null, 2)};
        ${jsContent}
    </script>
</body>
</html>
`;

// Write the combined HTML to public/index.html
fs.writeFileSync(outputPath, htmlContent, 'utf8');

console.log(`Successfully built single-file HTML to ${outputPath}`);
