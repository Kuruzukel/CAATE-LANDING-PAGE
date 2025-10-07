const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static assets
app.use('/img', express.static(path.join(__dirname, 'img')));
app.use('/LandingPage', express.static(path.join(__dirname, 'LandingPage')));
app.use('/', express.static(path.join(__dirname, 'LandingPage')));

// Root -> LandingPage/index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'LandingPage', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});


