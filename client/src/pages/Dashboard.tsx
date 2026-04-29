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
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
}

interface Trade {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  amount: number;
  price: number;
  date: string;
  status: "completed" | "pending";
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLocation("/login");
      return;
    }
    setUser(JSON.parse(storedUser));

    // Fetch trades
    fetch("/api/trades")
      .then((res) => res.json())
      .then((data) => setTrades(data.trades || []))
      .catch(() => {
        // Fallback demo data
        setTrades([
          {
            id: "1",
            symbol: "BTC/USD",
            type: "BUY",
            amount: 0.5,
            price: 45000,
            date: new Date().toISOString(),
            status: "completed",
          },
          {
            id: "2",
            symbol: "ETH/USD",
            type: "SELL",
            amount: 2,
            price: 2500,
            date: new Date(Date.now() - 3600000).toISOString(),
            status: "completed",
          },
        ]);
      });
  }, [setLocation]);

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
                item.path === "/dashboard"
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
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-400">Welcome back</p>
              <p className="font-semibold">{user?.name}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-green-400 rounded-full"></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                {
                  label: "Account Balance",
                  value: "$125,430.50",
                  change: "+12.5%",
                  positive: true,
                },
                {
                  label: "Today's Profit",
                  value: "$3,250.00",
                  change: "+8.2%",
                  positive: true,
                },
                {
                  label: "Open Positions",
                  value: "5",
                  change: "+2",
                  positive: true,
                },
                {
                  label: "Win Rate",
                  value: "68.5%",
                  change: "+3.2%",
                  positive: true,
                },
              ].map((stat, i) => (
                <div key={i} className="trading-card">
                  <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold mb-2">{stat.value}</p>
                  <p
                    className={
                      stat.positive ? "text-green-400 text-sm" : "text-red-400 text-sm"
                    }
                  >
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>

            {/* Recent Trades */}
            <div className="trading-card">
              <h2 className="text-xl font-bold mb-4">Recent Trades</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-cyan-500/20">
                      <th className="text-left py-3 px-4 text-gray-400">Symbol</th>
                      <th className="text-left py-3 px-4 text-gray-400">Type</th>
                      <th className="text-left py-3 px-4 text-gray-400">Amount</th>
                      <th className="text-left py-3 px-4 text-gray-400">Price</th>
                      <th className="text-left py-3 px-4 text-gray-400">Date</th>
                      <th className="text-left py-3 px-4 text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trades.map((trade) => (
                      <tr
                        key={trade.id}
                        className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors"
                      >
                        <td className="py-3 px-4 font-semibold">{trade.symbol}</td>
                        <td className="py-3 px-4">
                          <span
                            className={
                              trade.type === "BUY"
                                ? "text-green-400"
                                : "text-red-400"
                            }
                          >
                            {trade.type}
                          </span>
                        </td>
                        <td className="py-3 px-4">{trade.amount}</td>
                        <td className="py-3 px-4">${trade.price.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          {new Date(trade.date).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={
                              trade.status === "completed"
                                ? "text-green-400"
                                : "text-yellow-400"
                            }
                          >
                            {trade.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-4">
              <Button
                className="btn-primary-neon h-12 text-base"
                onClick={() => setLocation("/trading")}
              >
                Start Trading
              </Button>
              <Button
                className="btn-secondary-neon h-12 text-base"
                onClick={() => setLocation("/deposit")}
              >
                Deposit Funds
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
