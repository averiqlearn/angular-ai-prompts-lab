function calculateTotal(prices, taxRate) {
    let total = 0;
    for (let price of prices) {
        total += price;
    }
    return total + (total * taxRate); // taxRate is a rate (e.g. 0.08), not a flat amount
}