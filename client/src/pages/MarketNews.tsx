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
  Newspaper,
  AlertCircle,
  TrendingDown,
} from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  description: string;
  category: "market" | "crypto" | "stocks" | "economy";
  timestamp: string;
  impact: "high" | "medium" | "low";
  image?: string;
}

interface TradingAlert {
  id: string;
  symbol: string;
  type: "buy" | "sell";
  reason: string;
  price: number;
  timestamp: string;
}

export default function MarketNews() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"news" | "alerts">("news");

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
    { icon: Newspaper, label: "News", path: "/news" },
    { icon: DollarSign, label: "Deposit", path: "/deposit" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const newsItems: NewsItem[] = [
    {
      id: "1",
      title: "Bitcoin Breaks Above $46K as Institutional Interest Surges",
      description: "Major institutional investors increase crypto holdings amid market recovery. Bitcoin reaches highest level in 6 months.",
      category: "crypto",
      timestamp: "2 hours ago",
      impact: "high",
    },
    {
      id: "2",
      title: "Fed Signals Potential Rate Pause in Next Meeting",
      description: "Federal Reserve officials hint at possible pause in interest rate increases, boosting market sentiment.",
      category: "economy",
      timestamp: "4 hours ago",
      impact: "high",
    },
    {
      id: "3",
      title: "Ethereum 2.0 Upgrade Improves Network Efficiency by 40%",
      description: "Latest protocol upgrade reduces transaction costs and improves scalability for the Ethereum network.",
      category: "crypto",
      timestamp: "6 hours ago",
      impact: "medium",
    },
    {
      id: "4",
      title: "Tech Stocks Rally on Earnings Beat",
      description: "Major tech companies report better-than-expected quarterly earnings, driving sector gains.",
      category: "stocks",
      timestamp: "8 hours ago",
      impact: "medium",
    },
    {
      id: "5",
      title: "Oil Prices Stabilize After OPEC+ Meeting",
      description: "OPEC+ maintains production levels, bringing stability to global energy markets.",
      category: "market",
      timestamp: "10 hours ago",
      impact: "low",
    },
    {
      id: "6",
      title: "Gold Hits 2-Year High Amid Market Uncertainty",
      description: "Safe-haven asset gains as investors seek protection from market volatility.",
      category: "market",
      timestamp: "12 hours ago",
      impact: "medium",
    },
  ];

  const tradingAlerts: TradingAlert[] = [
    {
      id: "1",
      symbol: "BTC",
      type: "buy",
      reason: "Golden Cross on Daily Chart",
      price: 45230,
      timestamp: "1 hour ago",
    },
    {
      id: "2",
      symbol: "ETH",
      type: "sell",
      reason: "Resistance Level Reached",
      price: 2580,
      timestamp: "3 hours ago",
    },
    {
      id: "3",
      symbol: "SOL",
      type: "buy",
      reason: "Bullish Divergence Detected",
      price: 142.50,
      timestamp: "5 hours ago",
    },
    {
      id: "4",
      symbol: "AAPL",
      type: "sell",
      reason: "Earnings Miss Alert",
      price: 185.40,
      timestamp: "7 hours ago",
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "crypto":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "stocks":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "economy":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      default:
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "text-red-400";
      case "medium":
        return "text-yellow-400";
      default:
        return "text-green-400";
    }
  };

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
                item.path === "/news"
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
          <h1 className="text-2xl font-bold">Market News & Alerts</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            {[
              { id: "news", label: "Market News" },
              { id: "alerts", label: "Trading Alerts" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "news" | "alerts")}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-cyan-500 text-gray-900"
                    : "bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* News Tab */}
          {activeTab === "news" && (
            <div className="space-y-4">
              {newsItems.map((news) => (
                <div key={news.id} className="trading-card hover:border-cyan-500/50 transition-all">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-bold leading-tight">{news.title}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-4 ${getImpactColor(
                            news.impact
                          )}`}
                        >
                          {news.impact.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-gray-400 mb-3">{news.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(
                              news.category
                            )}`}
                          >
                            {news.category.toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500">{news.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Alerts Tab */}
          {activeTab === "alerts" && (
            <div className="space-y-4">
              {tradingAlerts.map((alert) => (
                <div key={alert.id} className="trading-card hover:border-cyan-500/50 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-lg ${
                          alert.type === "buy"
                            ? "bg-green-500/20"
                            : "bg-red-500/20"
                        }`}
                      >
                        {alert.type === "buy" ? (
                          <TrendingUp className="w-6 h-6 text-green-400" />
                        ) : (
                          <TrendingDown className="w-6 h-6 text-red-400" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-bold">{alert.symbol}</h3>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              alert.type === "buy"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {alert.type.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm">{alert.reason}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-cyan-400">
                        ${alert.price.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-500">{alert.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
