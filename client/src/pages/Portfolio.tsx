import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import {
  TrendingUp,
  LogOut,
  Home,
  Zap,
  DollarSign,
  Settings,
  Menu,
  X,
  Briefcase,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface Holding {
  symbol: string;
  name: string;
  amount: number;
  value: number;
  change: number;
  percentage: number;
}

export default function Portfolio() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      setLocation("/login");
      return;
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setLocation("/login");
  };

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/dashboard" },
    { icon: Zap, label: "Trading", path: "/trading" },
    { icon: Briefcase, label: "Portfolio", path: "/portfolio" },
    { icon: DollarSign, label: "Deposit", path: "/deposit" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const holdings: Holding[] = [
    { symbol: "BTC", name: "Bitcoin", amount: 0.5, value: 22615, change: 3.45, percentage: 35 },
    { symbol: "ETH", name: "Ethereum", amount: 5, value: 12900, change: 2.12, percentage: 20 },
    { symbol: "SOL", name: "Solana", amount: 50, value: 7125, change: 5.67, percentage: 11 },
    { symbol: "ADA", name: "Cardano", amount: 1000, value: 980, change: -1.23, percentage: 2 },
    { symbol: "USDC", name: "USD Coin", amount: 20000, value: 20000, change: 0, percentage: 32 },
  ];

  const allocationData = holdings.map((h) => ({
    name: h.symbol,
    value: h.percentage,
  }));

  const performanceData = [
    { month: "Jan", portfolio: 55000, benchmark: 52000 },
    { month: "Feb", portfolio: 58000, benchmark: 54000 },
    { month: "Mar", portfolio: 62000, benchmark: 56000 },
    { month: "Apr", portfolio: 65000, benchmark: 58000 },
    { month: "May", portfolio: 68000, benchmark: 61000 },
    { month: "Jun", portfolio: 64500, benchmark: 59000 },
  ];

  const monthlyReturns = [
    { month: "Jan", return: 5.2 },
    { month: "Feb", return: 3.8 },
    { month: "Mar", return: 4.5 },
    { month: "Apr", return: 6.2 },
    { month: "May", return: 2.9 },
    { month: "Jun", return: -3.1 },
  ];

  const COLORS = ["#00d9ff", "#00ff88", "#0099ff", "#ff6b6b", "#ffd700"];

  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0);
  const totalGain = holdings.reduce((sum, h) => sum + (h.value * h.change) / 100, 0);
  const gainPercentage = (totalGain / totalValue) * 100;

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
                item.path === "/portfolio"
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
        <div className="bg-card border-b border-border px-6 py-4">
          <h1 className="text-2xl font-bold">Portfolio Analysis</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            {/* Portfolio Summary */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { label: "Total Value", value: `$${totalValue.toLocaleString()}`, color: "text-cyan-400" },
                { label: "Total Gain", value: `$${totalGain.toLocaleString()}`, color: gainPercentage >= 0 ? "text-green-400" : "text-red-400" },
                { label: "Return %", value: `${gainPercentage >= 0 ? "+" : ""}${gainPercentage.toFixed(2)}%`, color: gainPercentage >= 0 ? "text-green-400" : "text-red-400" },
                { label: "Holdings", value: holdings.length.toString(), color: "text-blue-400" },
              ].map((stat, i) => (
                <div key={i} className="trading-card">
                  <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                  <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Asset Allocation */}
              <div className="trading-card">
                <h2 className="text-xl font-bold mb-4">Asset Allocation</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {allocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Portfolio vs Benchmark */}
              <div className="trading-card">
                <h2 className="text-xl font-bold mb-4">Performance vs Benchmark</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                    <XAxis dataKey="month" stroke="#a0aec0" />
                    <YAxis stroke="#a0aec0" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f3a",
                        border: "1px solid #00d9ff",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="portfolio"
                      stroke="#00d9ff"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="benchmark"
                      stroke="#00ff88"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Monthly Returns */}
              <div className="trading-card">
                <h2 className="text-xl font-bold mb-4">Monthly Returns</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyReturns}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                    <XAxis dataKey="month" stroke="#a0aec0" />
                    <YAxis stroke="#a0aec0" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1f3a",
                        border: "1px solid #00d9ff",
                      }}
                    />
                    <Bar dataKey="return" fill="#00d9ff" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Holdings Table */}
              <div className="trading-card">
                <h2 className="text-xl font-bold mb-4">Your Holdings</h2>
                <div className="space-y-3">
                  {holdings.map((holding, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20"
                    >
                      <div>
                        <p className="font-semibold">{holding.symbol}</p>
                        <p className="text-sm text-gray-400">{holding.amount} {holding.symbol}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${holding.value.toLocaleString()}</p>
                        <p
                          className={
                            holding.change >= 0 ? "text-green-400 text-sm" : "text-red-400 text-sm"
                          }
                        >
                          {holding.change >= 0 ? "+" : ""}{holding.change}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid md:grid-cols-3 gap-4">
              <Button
                className="btn-primary-neon h-12"
                onClick={() => setLocation("/trading")}
              >
                Rebalance Portfolio
              </Button>
              <Button
                className="btn-secondary-neon h-12"
                onClick={() => setLocation("/deposit")}
              >
                Add Funds
              </Button>
              <Button
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 h-12"
              >
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
