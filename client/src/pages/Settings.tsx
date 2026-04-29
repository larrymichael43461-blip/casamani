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
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
}

export default function SettingsPage() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    twoFactor: false,
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLocation("/login");
      return;
    }
    const userData = JSON.parse(storedUser);
    setUser(userData);
    setFormData({
      name: userData.name || "",
      email: userData.email || "",
      phone: "",
      twoFactor: false,
    });
  }, [setLocation]);

  const handleSaveSettings = () => {
    const updatedUser = { ...user, ...formData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Settings saved successfully!");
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
                item.path === "/settings"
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
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Profile Settings */}
            <div className="trading-card space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-2">Profile Settings</h2>
                <p className="text-gray-400">Manage your account information</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="bg-input border-cyan-500/30 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="bg-input border-cyan-500/30 text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <Input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="bg-input border-cyan-500/30 text-foreground"
                  />
                </div>
              </div>

              <Button
                className="btn-primary-neon"
                onClick={handleSaveSettings}
              >
                Save Profile
              </Button>
            </div>

            {/* Security Settings */}
            <div className="trading-card space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-2">Security</h2>
                <p className="text-gray-400">Protect your account</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                  <div>
                    <p className="font-semibold mb-1">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-400">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.twoFactor}
                      onChange={(e) =>
                        setFormData({ ...formData, twoFactor: e.target.checked })
                      }
                      className="w-5 h-5"
                    />
                  </label>
                </div>

                <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                  <p className="font-semibold mb-2">Change Password</p>
                  <p className="text-sm text-gray-400 mb-4">
                    Update your password regularly to keep your account secure
                  </p>
                  <Button
                    variant="outline"
                    className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                  >
                    Change Password
                  </Button>
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="trading-card space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-2">Notifications</h2>
                <p className="text-gray-400">Manage how you receive updates</p>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Trade Alerts", description: "Get notified when trades execute" },
                  { label: "Price Alerts", description: "Notifications for price changes" },
                  { label: "Email Updates", description: "Weekly market reports" },
                  { label: "Security Alerts", description: "Important account changes" },
                ].map((notif, i) => (
                  <label
                    key={i}
                    className="flex items-center justify-between p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/30 cursor-pointer hover:bg-cyan-500/20 transition-colors"
                  >
                    <div>
                      <p className="font-semibold">{notif.label}</p>
                      <p className="text-sm text-gray-400">{notif.description}</p>
                    </div>
                    <input type="checkbox" className="w-5 h-5" defaultChecked />
                  </label>
                ))}
              </div>
            </div>

            {/* Danger Zone */}
            <div className="trading-card border-red-500/30 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-red-400 mb-2">Danger Zone</h2>
                <p className="text-gray-400">Irreversible actions</p>
              </div>

              <Button
                variant="outline"
                className="w-full border-red-500/50 text-red-400 hover:bg-red-500/10"
              >
                Delete Account
              </Button>
            </div>

            {/* Save Button */}
            <Button
              className="w-full btn-primary-neon text-lg py-3"
              onClick={handleSaveSettings}
            >
              Save All Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
