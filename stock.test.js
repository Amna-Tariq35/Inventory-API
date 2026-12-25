
const calculateStock = require('./stock');

test('Should calculate remaining stock correctly', () => {
    expect(calculateStock(100, 30)).toBe(80);
});

test('Should reject when sold exceeds quantity', () => {
    expect(() => calculateStock(50, 70))
        .toThrow('Sold cannot exceed quantity');
});
