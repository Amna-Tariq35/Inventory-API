function calculateStock(quantity, sold) {

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0
    ) {
        throw new Error('Invalid input');
    }

    if (sold > quantity) {
        throw new Error('Sold cannot exceed quantity');
    }

    return quantity - sold;
}

module.exports = calculateStock;