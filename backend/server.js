const express = require('express');
const app = express();
app.get('/api/status', (req, res) => {
    res.json({ status: 'Travel API is Running', version: '1.0.0' });
});
app.listen(5000, () => console.log('Backend on port 5000'));
