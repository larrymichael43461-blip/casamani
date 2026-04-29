import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Star,
  Search,
  Eye,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface WatchlistItem {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  volume: string;
  marketCap: string;
  isFavorite: boolean;
}

export default function Watchlist() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([
    {
      id: "1",
      symbol: "BTC",
      name: "Bitcoin",
      price: 45230,
      change: 3.45,
      volume: "$28.5B",
      marketCap: "$885B",
      isFavorite: true,
    },
    {
      id: "2",
      symbol: "ETH",
      name: "Ethereum",
      price: 2580,
      change: 2.12,
      volume: "$15.2B",
      marketCap: "$310B",
      isFavorite: true,
    },
    {
      id: "3",
      symbol: "SOL",
      name: "Solana",
      price: 142.50,
      change: 5.67,
      volume: "$2.1B",
      marketCap: "$62B",
      isFavorite: false,
    },
    {
      id: "4",
      symbol: "ADA",
      name: "Cardano",
      price: 0.98,
      change: -1.23,
      volume: "$1.8B",
      marketCap: "$35B",
      isFavorite: false,
    },
    {
      id: "5",
      symbol: "XRP",
      name: "Ripple",
      price: 2.45,
      change: 4.56,
      volume: "$1.5B",
      marketCap: "$130B",
      isFavorite: false,
    },
    {
      id: "6",
      symbol: "DOGE",
      name: "Dogecoin",
      price: 0.32,
      change: 8.90,
      volume: "$0.8B",
      marketCap: "$46B",
      isFavorite: false,
    },
  ]);

  const [selectedAsset, setSelectedAsset] = useState<WatchlistItem>(watchlist[0]);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      setLocation("/login");
      return;
    }

    // Generate chart data
    const data = [];
    let price = selectedAsset.price;
    for (let i = 0; i < 24; i++) {
      price += (Math.random() - 0.5) * (selectedAsset.price * 0.02);
      data.push({
        time: `${i}:00`,
        price: Math.round(price * 100) / 100,
      });
    }
    setChartData(data);
  }, [selectedAsset, setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setLocation("/login");
  };

  const toggleFavorite = (id: string) => {
    setWatchlist(
      watchlist.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/dashboard" },
    { icon: Zap, label: "Trading", path: "/trading" },
    { icon: Eye, label: "Watchlist", path: "/watchlist" },
    { icon: DollarSign, label: "Deposit", path: "/deposit" },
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
                item.path === "/watchlist"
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
          <h1 className="text-2xl font-bold">Market Watchlist</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Watchlist */}
            <div className="lg:col-span-1">
              <div className="trading-card space-y-4">
                <div className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search assets..."
                    className="bg-input border-cyan-500/30 text-foreground placeholder:text-gray-500"
                  />
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {watchlist.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedAsset(item)}
                      className={`w-full p-3 rounded-lg transition-all text-left ${
                        selectedAsset.id === item.id
                          ? "bg-cyan-500/20 border border-cyan-400"
                          : "bg-cyan-500/5 border border-cyan-500/20 hover:bg-cyan-500/10"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-semibold">{item.symbol}</p>
                          <p className="text-xs text-gray-400">{item.name}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(item.id);
                          }}
                          className="p-1 hover:bg-cyan-500/20 rounded"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              item.isFavorite
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-400"
                            }`}
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">${item.price.toLocaleString()}</span>
                        <span
                          className={
                            item.change >= 0 ? "text-green-400" : "text-red-400"
                          }
                        >
                          {item.change >= 0 ? "+" : ""}{item.change}%
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart and Details */}
            <div className="lg:col-span-2 space-y-4">
              {/* Asset Header */}
              <div className="trading-card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-bold">{selectedAsset.symbol}</h2>
                    <p className="text-gray-400">{selectedAsset.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-cyan-400">
                      ${selectedAsset.price.toLocaleString()}
                    </p>
                    <p
                      className={
                        selectedAsset.change >= 0
                          ? "text-green-400 text-lg"
                          : "text-red-400 text-lg"
                      }
                    >
                      {selectedAsset.change >= 0 ? "+" : ""}{selectedAsset.change}%
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "24h Volume", value: selectedAsset.volume },
                    { label: "Market Cap", value: selectedAsset.marketCap },
                    { label: "Status", value: "Active" },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                      <p className="font-semibold">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="trading-card h-80">
                <h3 className="text-lg font-semibold mb-4">24h Price Chart</h3>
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

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  className="btn-secondary-neon h-12"
                  onClick={() => setLocation("/trading")}
                >
                  Buy {selectedAsset.symbol}
                </Button>
                <Button
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow-lg shadow-red-500/30 h-12"
                  onClick={() => setLocation("/trading")}
                >
                  Sell {selectedAsset.symbol}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
