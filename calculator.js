function calculateProfit(buyPrice, sellPrice, amount) {
  const totalBuy = buyPrice * amount;
  const totalSell = sellPrice * amount;
  const profit = totalSell - totalBuy;

  if (profit > 0) {
    console.log(`Profit: $${profit.toFixed(2)}`);
  } else if (profit < 0) {
    console.log(`Loss: $${Math.abs(profit).toFixed(2)}`);
  } else {
    console.log("No profit or loss — broke even.");
  }
}

// Example: bought SOL at $100, sold at $150, amount = 2
calculateProfit(100, 150, 2);