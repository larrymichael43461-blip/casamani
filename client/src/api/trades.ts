// Simulated trades API
// This is a client-side API simulation using localStorage

export interface Trade {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  amount: number;
  price: number;
  date: string;
  status: "completed" | "pending";
}

export async function getTrades(): Promise<Trade[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Get trades from localStorage or return demo data
  const trades = JSON.parse(localStorage.getItem("trades") || "[]");

  if (trades.length === 0) {
    // Return demo trades
    return [
      {
        id: "trade-1",
        symbol: "BTC/USD",
        type: "BUY",
        amount: 0.5,
        price: 45000,
        date: new Date().toISOString(),
        status: "completed",
      },
      {
        id: "trade-2",
        symbol: "ETH/USD",
        type: "SELL",
        amount: 2,
        price: 2500,
        date: new Date(Date.now() - 3600000).toISOString(),
        status: "completed",
      },
      {
        id: "trade-3",
        symbol: "XRP/USD",
        type: "BUY",
        amount: 100,
        price: 2.5,
        date: new Date(Date.now() - 7200000).toISOString(),
        status: "completed",
      },
    ];
  }

  return trades;
}

export async function createTrade(
  symbol: string,
  type: "BUY" | "SELL",
  amount: number,
  price: number
): Promise<Trade> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Validate input
  if (!symbol || !type || !amount || !price) {
    throw new Error("All fields are required");
  }

  if (amount <= 0 || price <= 0) {
    throw new Error("Amount and price must be positive");
  }

  // Create new trade
  const newTrade: Trade = {
    id: `trade_${Date.now()}`,
    symbol,
    type,
    amount,
    price,
    date: new Date().toISOString(),
    status: "completed",
  };

  // Save to localStorage
  const trades = JSON.parse(localStorage.getItem("trades") || "[]");
  trades.unshift(newTrade);
  localStorage.setItem("trades", JSON.stringify(trades));

  return newTrade;
}
