import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  LogOut,
  Home,
  Zap,
  DollarSign,
  Settings,
  Menu,
  X,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
}

export default function Trading() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSymbol, setSelectedSymbol] = useState("BTC/USD");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("45000");
  const [tradeType, setTradeType] = useState<"BUY" | "SELL">("BUY");
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLocation("/login");
      return;
    }
    setUser(JSON.parse(storedUser));

    // Generate fake chart data
    const data = [];
    let price = 45000;
    for (let i = 0; i < 24; i++) {
      price += (Math.random() - 0.5) * 1000;
      data.push({
        time: `${i}:00`,
        price: Math.round(price),
      });
    }
    setChartData(data);
  }, [setLocation]);

  const handleTrade = async () => {
    if (!amount) {
      alert("Please enter an amount");
      return;
    }

    try {
      const response = await fetch("/api/trades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symbol: selectedSymbol,
          type: tradeType,
          amount: parseFloat(amount),
          price: parseFloat(price),
        }),
      });

      if (response.ok) {
        alert(`${tradeType} order placed successfully!`);
        setAmount("");
      }
    } catch (error) {
      alert("Trade failed. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setLocation("/login");
  };

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/dashboard" },
    { icon: Zap, label: "Trading", path: "/trading" },
    { icon: DollarSign, label: "Deposit", path: "/deposit" },
    { icon: DollarSign, label: "Withdraw", path: "/withdraw" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const symbols = [
    { symbol: "BTC/USD", price: 45000 },
    { symbol: "ETH/USD", price: 2500 },
    { symbol: "XRP/USD", price: 2.5 },
    { symbol: "ADA/USD", price: 0.95 },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 flex items-center justify-between">
          <div className={`flex items-center gap-2 ${!sidebarOpen && "hidden"}`}>
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-green-400 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-gray-900" />
            </div>
            <span className="text-lg font-bold text-cyan-400">PrimeTrade</span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-sidebar-accent/20 rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => setLocation(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.path === "/trading"
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/20"
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-red-500/20 transition-colors"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Trading</h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-400">Balance</p>
              <p className="font-semibold text-green-400">$125,430.50</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Chart Section */}
            <div className="lg:col-span-2 space-y-4">
              {/* Symbol Selector */}
              <div className="trading-card">
                <div className="flex gap-2 flex-wrap">
                  {symbols.map((s) => (
                    <button
                      key={s.symbol}
                      onClick={() => {
                        setSelectedSymbol(s.symbol);
                        setPrice(s.price.toString());
                      }}
                      className={`px-4 py-2 rounded-lg transition-all ${
                        selectedSymbol === s.symbol
                          ? "bg-cyan-500 text-gray-900 font-semibold"
                          : "bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
                      }`}
                    >
                      {s.symbol}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="trading-card h-96">
                <h3 className="text-lg font-semibold mb-4">{selectedSymbol} Chart</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                    <XAxis dataKey="time" stroke="#a0aec0" />
                    <YAxis stroke="#a0aec0" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f3a",
                        border: "1px solid #00d9ff",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#00d9ff"
                      dot={false}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Market Info */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Current Price", value: `$${price}` },
                  { label: "24h High", value: "$48,500" },
                  { label: "24h Low", value: "$42,100" },
                ].map((info, i) => (
                  <div key={i} className="trading-card text-center">
                    <p className="text-gray-400 text-sm mb-2">{info.label}</p>
                    <p className="text-2xl font-bold text-cyan-400">{info.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Trade Panel */}
            <div className="trading-card h-fit sticky top-6">
              <h2 className="text-xl font-bold mb-6">Place Order</h2>

              {/* Trade Type Selector */}
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setTradeType("BUY")}
                  className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                    tradeType === "BUY"
                      ? "bg-green-500 text-gray-900"
                      : "bg-green-500/10 text-green-400 hover:bg-green-500/20"
                  }`}
                >
                  BUY
                </button>
                <button
                  onClick={() => setTradeType("SELL")}
                  className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                    tradeType === "SELL"
                      ? "bg-red-500 text-white"
                      : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                  }`}
                >
                  SELL
                </button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Symbol</label>
                  <select
                    value={selectedSymbol}
                    onChange={(e) => setSelectedSymbol(e.target.value)}
                    className="w-full bg-input border border-cyan-500/30 text-foreground rounded-lg px-3 py-2"
                  >
                    {symbols.map((s) => (
                      <option key={s.symbol} value={s.symbol}>
                        {s.symbol}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Amount</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="bg-input border-cyan-500/30 text-foreground placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Price</label>
                  <Input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="bg-input border-cyan-500/30 text-foreground"
                  />
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3">
                  <p className="text-sm text-gray-400 mb-1">Total</p>
                  <p className="text-2xl font-bold text-cyan-400">
                    ${(parseFloat(amount || "0") * parseFloat(price || "0")).toFixed(2)}
                  </p>
                </div>

                <Button
                  className={
                    tradeType === "BUY"
                      ? "w-full btn-secondary-neon"
                      : "w-full bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow-lg shadow-red-500/30"
                  }
                  onClick={handleTrade}
                >
                  {tradeType === "BUY" ? "Buy Now" : "Sell Now"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
