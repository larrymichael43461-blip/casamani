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
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
}

interface Transaction {
  id: string;
  user: string;
  amount: number;
  method: string;
  status: "completed" | "pending" | "failed";
  timestamp: string;
  avatar: string;
}



export default function Deposit() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("card");


  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLocation("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [setLocation]);

  const handleDeposit = async () => {
    if (!amount) {
      alert("Please enter an amount");
      return;
    }

    try {
      alert(`Deposit of $${amount} via ${method} initiated successfully!`);
      setAmount("");
    } catch (error) {
      alert("Deposit failed. Please try again.");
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

  const recentTransactions: Transaction[] = [
    {
      id: "1",
      user: "You",
      amount: 5000,
      method: "Credit Card",
      status: "completed",
      timestamp: "2 minutes ago",
      avatar: "👤",
    },
    {
      id: "2",
      user: "Sarah M.",
      amount: 2500,
      method: "Bank Transfer",
      status: "completed",
      timestamp: "15 minutes ago",
      avatar: "👩",
    },
    {
      id: "3",
      user: "John D.",
      amount: 10000,
      method: "Cryptocurrency",
      status: "completed",
      timestamp: "32 minutes ago",
      avatar: "👨",
    },
    {
      id: "4",
      user: "Emma L.",
      amount: 1500,
      method: "Credit Card",
      status: "pending",
      timestamp: "1 hour ago",
      avatar: "👩‍🦰",
    },
    {
      id: "5",
      user: "Mike T.",
      amount: 7500,
      method: "Bank Transfer",
      status: "completed",
      timestamp: "2 hours ago",
      avatar: "👨‍💼",
    },
    {
      id: "6",
      user: "Lisa R.",
      amount: 3000,
      method: "Credit Card",
      status: "completed",
      timestamp: "3 hours ago",
      avatar: "👩‍🔬",
    },
  ];



  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case "failed":
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 border-green-500/30";
      case "pending":
        return "bg-yellow-500/10 border-yellow-500/30";
      case "failed":
        return "bg-red-500/10 border-red-500/30";
      default:
        return "bg-cyan-500/10 border-cyan-500/30";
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
                item.path === "/deposit"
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
          <h1 className="text-2xl font-bold">Deposit Funds</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-2xl mx-auto">
            <div className="trading-card space-y-6">
                <div>
                  <h2 className="text-xl font-bold mb-4">Add Funds to Your Account</h2>
                  <p className="text-gray-400">
                    Choose a payment method and enter the amount you'd like to deposit.
                  </p>
                </div>

                {/* Payment Method Selection */}
                <div>
                  <label className="block text-sm font-medium mb-4">Payment Method</label>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { id: "card", label: "Credit Card", icon: "💳" },
                      { id: "bank", label: "Bank Transfer", icon: "🏦" },
                      { id: "crypto", label: "Cryptocurrency", icon: "₿" },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className={`p-4 rounded-lg border-2 transition-all text-center ${
                          method === m.id
                            ? "border-cyan-400 bg-cyan-500/10"
                            : "border-cyan-500/30 hover:border-cyan-500/50"
                        }`}
                      >
                        <div className="text-3xl mb-2">{m.icon}</div>
                        <p className="font-semibold">{m.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Input */}
                <div>
                  <label className="block text-sm font-medium mb-2">Amount (USD)</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="bg-input border-cyan-500/30 text-foreground placeholder:text-gray-500 text-lg py-3"
                  />
                </div>

                {/* Quick Amount Buttons */}
                <div>
                  <p className="text-sm text-gray-400 mb-3">Quick amounts:</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[100, 500, 1000, 5000].map((quickAmount) => (
                      <button
                        key={quickAmount}
                        onClick={() => setAmount(quickAmount.toString())}
                        className="py-2 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors font-semibold"
                      >
                        ${quickAmount}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                {amount && (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <p className="text-sm text-gray-400 mb-2">Deposit Summary</p>
                    <div className="flex justify-between items-center mb-3">
                      <span>Amount:</span>
                      <span className="font-bold text-green-400">${amount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Method:</span>
                      <span className="font-bold capitalize">{method}</span>
                    </div>
                  </div>
                )}

                {/* Terms */}
                <div className="text-sm text-gray-400">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                    I agree to the deposit terms and conditions
                  </label>
                </div>

                {/* Submit Button */}
                <Button
                  className="w-full btn-primary-neon text-lg py-3"
                  onClick={handleDeposit}
                  disabled={!amount}
                >
                  Confirm Deposit
                </Button>

                {/* Info */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-sm text-blue-300">
                    <strong>Note:</strong> This is a simulated trading platform. No real funds
                    will be transferred.
                  </p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
