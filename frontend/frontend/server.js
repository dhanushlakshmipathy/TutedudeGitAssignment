const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Serve frontend HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Handle form submission
app.post('/submit-form', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Load backend URL from environment or fallback local URL
        const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000/submit';

        // Send form data to Python Flask backend
        const response = await axios.post(
            backendUrl,
            new URLSearchParams({ name, email, message }),
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        );

        res.send(`
            <h1>Success!</h1>
            <p>${response.data.message}</p>
            <a href="/">Go back</a>
        `);

    } catch (error) {
        console.error('Error submitting to backend:', error.message);

        res.status(500).send(`
            <h1>Error</h1>
            <p>Failed to submit form to backend.</p>
            <p>${error.message}</p>
            <a href="/">Go back</a>
        `);
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Frontend server running at http://localhost:${PORT}`);
});
