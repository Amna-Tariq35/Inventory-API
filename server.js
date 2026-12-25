
const express = require('express');
const calculateStock = require('./stock');

const app = express();

app.use(express.json());

// GET /health Endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Inventory API is running'
    });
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
