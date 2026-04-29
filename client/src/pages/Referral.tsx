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
  Users,
  Copy,
  Gift,
} from "lucide-react";

interface Referral {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  status: "active" | "pending";
  commission: number;
}

export default function Referral() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copied, setCopied] = useState(false);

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
    { icon: Users, label: "Referral", path: "/referral" },
    { icon: DollarSign, label: "Deposit", path: "/deposit" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const referrals: Referral[] = [
    {
      id: "1",
      name: "Alex Johnson",
      email: "alex@example.com",
      joinDate: "2026-03-15",
      status: "active",
      commission: 250,
    },
    {
      id: "2",
      name: "Sarah Williams",
      email: "sarah@example.com",
      joinDate: "2026-03-10",
      status: "active",
      commission: 180,
    },
    {
      id: "3",
      name: "Mike Chen",
      email: "mike@example.com",
      joinDate: "2026-03-05",
      status: "pending",
      commission: 0,
    },
    {
      id: "4",
      name: "Emma Davis",
      email: "emma@example.com",
      joinDate: "2026-02-28",
      status: "active",
      commission: 420,
    },
  ];

  const referralLink = "https://primetrade.com/ref/USER123456";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
                item.path === "/referral"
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
          <h1 className="text-2xl font-bold">Referral Program</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            {/* Referral Stats */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { label: "Total Referrals", value: "4", icon: "👥" },
                { label: "Active Referrals", value: "3", icon: "✓" },
                { label: "Total Earnings", value: "$850", icon: "💰" },
                { label: "Pending Earnings", value: "$125", icon: "⏳" },
              ].map((stat, i) => (
                <div key={i} className="trading-card">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <p className="text-3xl font-bold text-cyan-400">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Referral Link */}
            <div className="trading-card">
              <h2 className="text-xl font-bold mb-4">Your Referral Link</h2>
              <p className="text-gray-400 mb-4">
                Share this link with friends and earn 10% commission on their trading fees
              </p>
              <div className="flex gap-2">
                <Input
                  value={referralLink}
                  readOnly
                  className="bg-input border-cyan-500/30 text-foreground"
                />
                <Button
                  className="btn-primary-neon flex items-center gap-2 whitespace-nowrap"
                  onClick={copyToClipboard}
                >
                  <Copy className="w-4 h-4" />
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
            </div>

            {/* Commission Structure */}
            <div className="trading-card">
              <h2 className="text-xl font-bold mb-4">Commission Structure</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  {
                    tier: "Tier 1",
                    referrals: "1-5",
                    commission: "5%",
                    bonus: "No bonus",
                  },
                  {
                    tier: "Tier 2",
                    referrals: "6-15",
                    commission: "10%",
                    bonus: "$50 bonus",
                  },
                  {
                    tier: "Tier 3",
                    referrals: "16+",
                    commission: "15%",
                    bonus: "$200 bonus",
                  },
                ].map((tier, i) => (
                  <div
                    key={i}
                    className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4"
                  >
                    <p className="font-bold text-lg mb-3">{tier.tier}</p>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-gray-400">Referrals:</span>{" "}
                        <span className="font-semibold">{tier.referrals}</span>
                      </p>
                      <p>
                        <span className="text-gray-400">Commission:</span>{" "}
                        <span className="font-semibold text-green-400">{tier.commission}</span>
                      </p>
                      <p>
                        <span className="text-gray-400">Bonus:</span>{" "}
                        <span className="font-semibold text-yellow-400">{tier.bonus}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Referrals List */}
            <div className="trading-card">
              <h2 className="text-xl font-bold mb-4">Your Referrals</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-cyan-500/20">
                      <th className="text-left py-3 px-4 text-gray-400">Name</th>
                      <th className="text-left py-3 px-4 text-gray-400">Email</th>
                      <th className="text-left py-3 px-4 text-gray-400">Join Date</th>
                      <th className="text-left py-3 px-4 text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 text-gray-400">Commission</th>
                    </tr>
                  </thead>
                  <tbody>
                    {referrals.map((referral) => (
                      <tr
                        key={referral.id}
                        className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors"
                      >
                        <td className="py-3 px-4 font-semibold">{referral.name}</td>
                        <td className="py-3 px-4 text-gray-400">{referral.email}</td>
                        <td className="py-3 px-4">
                          {new Date(referral.joinDate).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              referral.status === "active"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {referral.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-green-400 font-bold">
                          ${referral.commission}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* How It Works */}
            <div className="trading-card">
              <h2 className="text-xl font-bold mb-4">How It Works</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    step: 1,
                    title: "Share Your Link",
                    description: "Send your referral link to friends and colleagues",
                    icon: "🔗",
                  },
                  {
                    step: 2,
                    title: "They Join",
                    description: "Your referrals sign up using your unique link",
                    icon: "👤",
                  },
                  {
                    step: 3,
                    title: "You Earn",
                    description: "Earn commission on their trading fees forever",
                    icon: "💵",
                  },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="text-5xl mb-3">{item.icon}</div>
                    <h3 className="font-bold mb-2">Step {item.step}: {item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Withdrawal */}
            <div className="trading-card bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Gift className="w-6 h-6 text-green-400" />
                    Ready to Withdraw?
                  </h2>
                  <p className="text-gray-400">
                    You have $850 in available earnings ready to withdraw
                  </p>
                </div>
                <Button className="btn-secondary-neon">Withdraw Earnings</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
