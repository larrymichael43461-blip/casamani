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
  BookOpen,
  Play,
  Award,
  Lock,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  lessons: number;
  progress: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  locked: boolean;
  icon: string;
}

interface Resource {
  id: string;
  title: string;
  type: "ebook" | "video" | "webinar" | "tool";
  description: string;
  icon: string;
}

export default function Education() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"courses" | "resources">("courses");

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
    { icon: BookOpen, label: "Education", path: "/education" },
    { icon: DollarSign, label: "Deposit", path: "/deposit" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const courses: Course[] = [
    {
      id: "1",
      title: "Technical Analysis Basics",
      description: "Learn the fundamentals of reading charts and identifying patterns",
      lessons: 12,
      progress: 75,
      difficulty: "beginner",
      locked: false,
      icon: "📊",
    },
    {
      id: "2",
      title: "Forex Trading Fundamentals",
      description: "Master currency trading strategies and risk management",
      lessons: 8,
      progress: 45,
      difficulty: "intermediate",
      locked: false,
      icon: "💱",
    },
    {
      id: "3",
      title: "Crypto Trading Strategies",
      description: "Advanced techniques for cryptocurrency market trading",
      lessons: 10,
      progress: 60,
      difficulty: "intermediate",
      locked: false,
      icon: "₿",
    },
    {
      id: "4",
      title: "Options Trading Mastery",
      description: "Complete guide to options strategies and advanced techniques",
      lessons: 15,
      progress: 0,
      difficulty: "advanced",
      locked: true,
      icon: "📈",
    },
    {
      id: "5",
      title: "Risk Management & Portfolio",
      description: "Learn to protect your investments and build balanced portfolios",
      lessons: 9,
      progress: 0,
      difficulty: "intermediate",
      locked: true,
      icon: "🛡️",
    },
    {
      id: "6",
      title: "Algorithmic Trading",
      description: "Introduction to automated trading systems and backtesting",
      lessons: 11,
      progress: 0,
      difficulty: "advanced",
      locked: true,
      icon: "🤖",
    },
  ];

  const resources: Resource[] = [
    {
      id: "1",
      title: "Trading Psychology Guide",
      type: "ebook",
      description: "Master the mental aspects of successful trading",
      icon: "📖",
    },
    {
      id: "2",
      title: "Live Webinar: Market Analysis",
      type: "webinar",
      description: "Weekly market analysis with professional traders",
      icon: "🎥",
    },
    {
      id: "3",
      title: "Technical Indicators Explained",
      type: "video",
      description: "Deep dive into popular technical indicators",
      icon: "📹",
    },
    {
      id: "4",
      title: "Portfolio Calculator Tool",
      type: "tool",
      description: "Advanced portfolio analysis and optimization tool",
      icon: "🧮",
    },
    {
      id: "5",
      title: "Market Trends Report",
      type: "ebook",
      description: "Monthly analysis of global market trends",
      icon: "📊",
    },
    {
      id: "6",
      title: "Trading Journal Template",
      type: "tool",
      description: "Track and analyze your trades effectively",
      icon: "📝",
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-500/20 text-green-400";
      case "intermediate":
        return "bg-yellow-500/20 text-yellow-400";
      case "advanced":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-cyan-500/20 text-cyan-400";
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
                item.path === "/education"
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
          <h1 className="text-2xl font-bold">Trading Education Hub</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            {[
              { id: "courses", label: "Courses" },
              { id: "resources", label: "Resources" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "courses" | "resources")}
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

          {/* Courses Tab */}
          {activeTab === "courses" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="trading-card hover:border-cyan-500/50 transition-all flex flex-col">
                  <div className="text-4xl mb-3">{course.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{course.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-1">{course.description}</p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className={`px-2 py-1 rounded ${getDifficultyColor(course.difficulty)}`}>
                        {course.difficulty.toUpperCase()}
                      </span>
                      <span className="text-gray-400">{course.lessons} lessons</span>
                    </div>

                    {!course.locked && course.progress > 0 && (
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <div className="w-full bg-cyan-500/20 rounded-full h-2">
                          <div
                            className="bg-cyan-400 h-2 rounded-full transition-all"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    <Button
                      className={
                        course.locked
                          ? "w-full border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                          : "w-full btn-primary-neon"
                      }
                      disabled={course.locked}
                    >
                      {course.locked ? (
                        <>
                          <Lock className="w-4 h-4 mr-2" />
                          Locked
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          {course.progress > 0 ? "Continue" : "Start"}
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Resources Tab */}
          {activeTab === "resources" && (
            <div className="grid md:grid-cols-2 gap-6">
              {resources.map((resource) => (
                <div key={resource.id} className="trading-card hover:border-cyan-500/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{resource.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2">{resource.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{resource.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs px-3 py-1 rounded bg-cyan-500/20 text-cyan-400">
                          {resource.type.toUpperCase()}
                        </span>
                        <Button className="btn-primary-neon text-sm">
                          Access Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Learning Path */}
          <div className="mt-12 trading-card">
            <h2 className="text-2xl font-bold mb-6">Your Learning Path</h2>
            <div className="space-y-4">
              {[
                { step: 1, title: "Basics", status: "completed", icon: "✓" },
                { step: 2, title: "Technical Analysis", status: "in-progress", icon: "→" },
                { step: 3, title: "Risk Management", status: "locked", icon: "🔒" },
                { step: 4, title: "Advanced Strategies", status: "locked", icon: "🔒" },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-lg border flex items-center gap-4 ${
                    item.status === "completed"
                      ? "bg-green-500/10 border-green-500/30"
                      : item.status === "in-progress"
                      ? "bg-cyan-500/10 border-cyan-500/30"
                      : "bg-gray-500/10 border-gray-500/30"
                  }`}
                >
                  <div className="text-2xl">{item.icon}</div>
                  <div className="flex-1">
                    <p className="font-semibold">Step {item.step}: {item.title}</p>
                    <p className="text-sm text-gray-400 capitalize">{item.status.replace("-", " ")}</p>
                  </div>
                  {item.status === "completed" && (
                    <Award className="w-5 h-5 text-green-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
