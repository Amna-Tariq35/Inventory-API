const express = require('express');
const calculateStock = require('./stock');
const client = require('prom-client');

const app = express();

app.use(express.json());

// Collect default application metrics
client.collectDefaultMetrics();

// GET /health Endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Inventory API is running'
    });
});

// GET /metrics Endpoint
app.get('/metrics', async (req, res) => {
    try {
        res.set('Content-Type', client.register.contentType);
        res.end(await client.register.metrics());
    } catch (error) {
        res.status(500).end(error.message);
    }
});

// POST /stock Endpoint
app.post('/stock', (req, res) => {
    const { quantity, sold } = req.body;

    try {
        const remainingStock = calculateStock(quantity, sold);

        res.status(200).json({
            quantity,
            sold,
            remainingStock
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// Start Server on Port 3000
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Inventory API running on port ${PORT}`);
});
