import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { TrendingUp, Shield, Zap, BarChart3, CheckCircle, Clock } from "lucide-react";

interface Transaction {
  id: string;
  user: string;
  amount: number;
  type: "deposit" | "withdrawal";
  method: string;
  timestamp: string;
  avatar: string;
}

export default function Landing() {
  const [, setLocation] = useLocation();

  const liveTransactions: Transaction[] = [
    {
      id: "1",
      user: "Alex M.",
      amount: 5000,
      type: "deposit",
      method: "Credit Card",
      timestamp: "Just now",
      avatar: "👨‍💼",
    },
    {
      id: "2",
      user: "Sarah K.",
      amount: 8750,
      type: "withdrawal",
      method: "Bank Transfer",
      timestamp: "2 min ago",
      avatar: "👩",
    },
    {
      id: "3",
      user: "James L.",
      amount: 2500,
      type: "deposit",
      method: "Cryptocurrency",
      timestamp: "5 min ago",
      avatar: "👨‍🎓",
    },
    {
      id: "4",
      user: "Emma R.",
      amount: 12000,
      type: "withdrawal",
      method: "Credit Card",
      timestamp: "8 min ago",
      avatar: "👩‍💻",
    },
    {
      id: "5",
      user: "Michael T.",
      amount: 3500,
      type: "deposit",
      method: "Bank Transfer",
      timestamp: "12 min ago",
      avatar: "👨",
    },
    {
      id: "6",
      user: "Lisa N.",
      amount: 6200,
      type: "withdrawal",
      method: "Cryptocurrency",
      timestamp: "15 min ago",
      avatar: "👩‍🎨",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-cyan-500/20 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-green-400 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-gray-900" />
            </div>
            <span className="text-xl font-bold text-cyan-400">PrimeTrade</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-foreground hover:text-cyan-400"
              onClick={() => setLocation("/login")}
            >
              Login
            </Button>
            <Button
              className="btn-primary-neon"
              onClick={() => setLocation("/signup")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="text-white">Trade with</span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                  Confidence
                </span>
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                Experience lightning-fast trading, real-time market data, and advanced analytics. Our platform is built for traders who demand excellence.
              </p>
              <div className="flex gap-4 pt-4">
                <Button
                  className="btn-primary-neon text-lg px-8 py-6"
                  onClick={() => setLocation("/signup")}
                >
                  Start Trading Now
                </Button>
                <Button
                  variant="outline"
                  className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 text-lg px-8 py-6"
                >
                  Learn More
                </Button>
              </div>
            </div>

            {/* Decorative Chart */}
            <div className="relative h-96 bg-gradient-to-br from-cyan-500/10 to-green-500/10 rounded-2xl border border-cyan-500/30 p-8 flex items-end justify-center">
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-green-500/20 rounded-full blur-3xl"></div>
              </div>
              <div className="relative flex items-end gap-2 h-48">
                {[40, 60, 45, 75, 55, 80, 65, 90].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-cyan-400 to-green-400 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Activity Section */}
      <section className="py-20 px-4 border-t border-blue-200 bg-white">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Live Trading Activity</h2>
            <p className="text-gray-600 text-lg">Join thousands of traders depositing and withdrawing daily</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Deposits Column */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-green-400 flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5" />
                Live Deposits
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {liveTransactions
                  .filter((tx) => tx.type === "deposit")
                  .map((tx) => (
                    <div
                      key={tx.id}
                      className="bg-green-50 border border-green-300 rounded-lg p-3 hover:border-green-500 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{tx.avatar}</span>
                          <div>
                            <p className="font-semibold text-sm text-gray-900">{tx.user}</p>
                            <p className="text-xs text-gray-600">{tx.method}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">${tx.amount.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">{tx.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Withdrawals Column */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5" />
                Live Withdrawals
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {liveTransactions
                  .filter((tx) => tx.type === "withdrawal")
                  .map((tx) => (
                    <div
                      key={tx.id}
                      className="bg-blue-50 border border-blue-300 rounded-lg p-3 hover:border-blue-500 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{tx.avatar}</span>
                          <div>
                            <p className="font-semibold text-sm text-gray-900">{tx.user}</p>
                            <p className="text-xs text-gray-600">{tx.method}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-600">${tx.amount.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">{tx.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="inline-block bg-gradient-to-r from-green-100 to-blue-100 border border-blue-300 rounded-lg px-6 py-3">
              <p className="text-sm text-gray-900 font-medium">
                💰 <strong>$3.2M+</strong> processed today | 🔒 <strong>100% Secure</strong> | ⚡ <strong>Instant Processing</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 border-t border-blue-200 bg-white">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Why Choose PrimeTrade?</h2>
            <p className="text-gray-600 text-lg">Everything you need for professional trading</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Sub-millisecond order execution for maximum profit potential",
              },
              {
                icon: Shield,
                title: "Secure & Safe",
                description: "Military-grade encryption protects your assets 24/7",
              },
              {
                icon: BarChart3,
                title: "Advanced Analytics",
                description: "Real-time charts and technical indicators at your fingertips",
              },
              {
                icon: TrendingUp,
                title: "High Returns",
                description: "Proven strategies deliver consistent profit opportunities",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:border-blue-400 hover:shadow-lg transition-all duration-300 group"
              >
                <feature.icon className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 border-t border-cyan-500/20">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400 text-lg">Choose the plan that fits your trading style</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "$0",
                features: ["Real-time data", "5 trades/day", "Basic charts", "Email support"],
              },
              {
                name: "Pro",
                price: "$29",
                features: ["Unlimited trades", "Advanced analytics", "Priority support", "API access"],
                highlighted: true,
              },
              {
                name: "Elite",
                price: "$99",
                features: ["Dedicated account manager", "Custom strategies", "VIP support", "Exclusive signals"],
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`trading-card transition-all duration-300 ${
                  plan.highlighted
                    ? "border-cyan-400 bg-cyan-500/5 scale-105"
                    : "hover:border-cyan-500/50"
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-cyan-400 mb-6">
                  {plan.price}
                  <span className="text-sm text-gray-400">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={
                    plan.highlighted
                      ? "w-full btn-primary-neon"
                      : "w-full border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                  }
                  onClick={() => setLocation("/signup")}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 border-t border-cyan-500/20">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Trading?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of successful traders on PrimeTrade today
          </p>
          <Button
            className="btn-primary-neon text-lg px-12 py-6"
            onClick={() => setLocation("/signup")}
          >
            Create Free Account
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 py-8 px-4 text-center text-gray-400">
        <p>&copy; 2026 PrimeTrade. All rights reserved. | Simulated Trading Platform</p>
      </footer>
    </div>
  );
}
