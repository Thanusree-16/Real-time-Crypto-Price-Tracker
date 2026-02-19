const coin = "bitcoin";
let prices = [];   // Store last 10 prices
const MAX_POINTS = 10;

async function fetchPrice() {
    try {
        const response = await fetch(
            `https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=inr`
        );

        const data = await response.json();
        const currentPrice = data[coin].inr;

        // Update UI
        document.getElementById("price").innerText =
            "₹ " + currentPrice;

        document.getElementById("updated").innerText =
            "Updated: " + new Date().toLocaleTimeString();

        // Add to price history
        prices.push(currentPrice);

        // Constraint: Keep only last 10 prices
        if (prices.length > MAX_POINTS) {
            prices.shift();
        }

        predictTrend(currentPrice);

    } catch (error) {
        console.log("Error:", error);
    }
}

function predictTrend(currentPrice) {
    if (prices.length < 2) return;

    const sum = prices.reduce((a, b) => a + b, 0);
    const movingAverage = sum / prices.length;

    const trendElement = document.getElementById("trend");

    if (currentPrice > movingAverage) {
        trendElement.innerText = "📈 Uptrend Detected";
        trendElement.className = "up";
    } else {
        trendElement.innerText = "📉 Downtrend Detected";
        trendElement.className = "down";
    }
}

// API Polling every 10 seconds
fetchPrice();
setInterval(fetchPrice, 10000);
