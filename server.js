const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Static files serve karne ke liye
app.use(express.static(path.join(__dirname)));

// Home route - index.html serve karega
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Command API
app.get('/command', (req, res) => {
    const command = req.query.name;

    if (!command) {
        return res.status(400).send('❌ No command provided');
    }

    console.log(`🎯 Command received: ${command}`);
    res.send(`✅ Command "${command}" executed successfully!`);
});

// *NEW* FreeFire API
app.get('/v1/public/freefire/:id', (req, res) => {
    const id = req.params.id;
    console.log(`🔥 FreeFire request received for ID: ${id}`);

    // Yaha tum apna FreeFire ka actual kaam likhoge
    res.json({
        status: 'success',
        message: `FreeFire ID ${id} processed successfully`
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});