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
  MessageSquare,
  Heart,
  Share2,
  MessageCircle,
} from "lucide-react";

interface Post {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
}

interface Trader {
  id: string;
  name: string;
  avatar: string;
  winRate: number;
  totalTrades: number;
  followers: number;
  monthlyReturn: number;
}

export default function Community() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"feed" | "traders" | "strategies">("feed");
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: "TraderMark",
      avatar: "👨‍💼",
      timestamp: "2 hours ago",
      content: "Just closed a profitable BTC trade! 🚀 +15% gain on this swing trade. Technical analysis really paid off today.",
      likes: 245,
      comments: 32,
      shares: 18,
      liked: false,
    },
    {
      id: "2",
      author: "CryptoQueen",
      avatar: "👩‍💼",
      content: "New strategy alert! 📊 Using the Ichimoku Cloud for better entry points. Already seeing great results in backtesting.",
      timestamp: "4 hours ago",
      likes: 189,
      comments: 45,
      shares: 24,
      liked: false,
    },
    {
      id: "3",
      author: "FXMaster",
      avatar: "🎯",
      content: "Risk management is key! Never risk more than 2% per trade. This simple rule has saved my portfolio multiple times.",
      timestamp: "6 hours ago",
      likes: 412,
      comments: 67,
      shares: 89,
      liked: false,
    },
  ]);

  const topTraders: Trader[] = [
    {
      id: "1",
      name: "CryptoKing",
      avatar: "👑",
      winRate: 68,
      totalTrades: 234,
      followers: 1250,
      monthlyReturn: 42.5,
    },
    {
      id: "2",
      name: "AlphaTrader",
      avatar: "⚡",
      winRate: 65,
      totalTrades: 189,
      followers: 980,
      monthlyReturn: 38.2,
    },
    {
      id: "3",
      name: "ProAnalyst",
      avatar: "📈",
      winRate: 62,
      totalTrades: 267,
      followers: 1450,
      monthlyReturn: 35.8,
    },
    {
      id: "4",
      name: "SwingMaster",
      avatar: "🎪",
      winRate: 58,
      totalTrades: 145,
      followers: 750,
      monthlyReturn: 31.2,
    },
  ];

  const strategies = [
    {
      id: "1",
      name: "Momentum Breakout",
      author: "TraderMark",
      followers: 234,
      winRate: 64,
      description: "Trade breakouts with volume confirmation for high probability setups",
    },
    {
      id: "2",
      name: "Trend Rider",
      author: "CryptoQueen",
      followers: 189,
      winRate: 71,
      description: "Follow major trends using moving averages and support/resistance levels",
    },
    {
      id: "3",
      name: "Scalping Pro",
      author: "FXMaster",
      followers: 412,
      winRate: 58,
      description: "Quick scalps on 5-minute charts with tight stops and quick profits",
    },
  ];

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

  const toggleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/dashboard" },
    { icon: Zap, label: "Trading", path: "/trading" },
    { icon: MessageSquare, label: "Community", path: "/community" },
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
                item.path === "/community"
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
          <h1 className="text-2xl font-bold">Trading Community</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            {[
              { id: "feed", label: "Social Feed" },
              { id: "traders", label: "Top Traders" },
              { id: "strategies", label: "Strategies" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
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

          {/* Social Feed Tab */}
          {activeTab === "feed" && (
            <div className="max-w-2xl space-y-4">
              {/* Post Input */}
              <div className="trading-card">
                <div className="flex gap-3">
                  <div className="text-3xl">👤</div>
                  <div className="flex-1">
                    <Input
                      placeholder="Share your trading insights..."
                      className="bg-input border-cyan-500/30 text-foreground placeholder:text-gray-500 mb-3"
                    />
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" className="border-cyan-500/50">
                        Cancel
                      </Button>
                      <Button className="btn-primary-neon">Post</Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Posts */}
              {posts.map((post) => (
                <div key={post.id} className="trading-card hover:border-cyan-500/50 transition-all">
                  <div className="flex gap-3">
                    <div className="text-3xl">{post.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold">{post.author}</h3>
                        <span className="text-sm text-gray-500">{post.timestamp}</span>
                      </div>
                      <p className="text-gray-300 mb-4">{post.content}</p>
                      <div className="flex items-center justify-between text-gray-400 text-sm">
                        <button
                          onClick={() => toggleLike(post.id)}
                          className={`flex items-center gap-2 hover:text-cyan-400 transition-colors ${
                            post.liked ? "text-red-400" : ""
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${post.liked ? "fill-red-400" : ""}`}
                          />
                          {post.likes}
                        </button>
                        <button className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          {post.comments}
                        </button>
                        <button className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                          <Share2 className="w-4 h-4" />
                          {post.shares}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Top Traders Tab */}
          {activeTab === "traders" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {topTraders.map((trader) => (
                <div key={trader.id} className="trading-card hover:border-cyan-500/50 transition-all">
                  <div className="text-center mb-4">
                    <div className="text-5xl mb-2">{trader.avatar}</div>
                    <h3 className="font-bold">{trader.name}</h3>
                  </div>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Win Rate</span>
                      <span className="font-semibold text-green-400">{trader.winRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Trades</span>
                      <span className="font-semibold">{trader.totalTrades}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Followers</span>
                      <span className="font-semibold text-cyan-400">{trader.followers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Monthly Return</span>
                      <span className="font-semibold text-green-400">+{trader.monthlyReturn}%</span>
                    </div>
                  </div>
                  <Button className="w-full btn-primary-neon text-sm">Follow</Button>
                </div>
              ))}
            </div>
          )}

          {/* Strategies Tab */}
          {activeTab === "strategies" && (
            <div className="space-y-4">
              {strategies.map((strategy) => (
                <div key={strategy.id} className="trading-card hover:border-cyan-500/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold">{strategy.name}</h3>
                      <p className="text-sm text-gray-400">by {strategy.author}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
                      {strategy.winRate}% Win Rate
                    </span>
                  </div>
                  <p className="text-gray-300 mb-4">{strategy.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      👥 {strategy.followers} followers
                    </span>
                    <Button className="btn-secondary-neon text-sm">Copy Strategy</Button>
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
