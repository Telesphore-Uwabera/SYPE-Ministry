import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "@/components/AdminLayout";
import SEO from "@/components/SEO";
import {
  Shield,
  BarChart3,
  Users,
  Newspaper,
  FolderKanban,
  Calendar,
  DollarSign,
  HelpCircle,
  BookOpen,
  BookMarked,
  UsersRound,
  Mail,
  Settings,
  Menu,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { buildApiUrl } from "@/lib/apiConfig";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import MemberManagement from "@/components/admin/MemberManagement";
import NewsManagement from "@/components/admin/NewsManagement";
import ProjectManagement from "@/components/admin/ProjectManagement";
import EventManagement from "@/components/admin/EventManagement";
import DonationManagement from "@/components/admin/DonationManagement";
import FAQManagement from "@/components/admin/FAQManagement";
import BookManagement from "@/components/admin/BookManagement";
import Communication from "@/components/admin/Communication";
import AnalyticsDashboard from "@/components/admin/AnalyticsDashboard";
import SettingsManagement from "@/components/admin/Settings";
import CommitteeManagement from "@/components/admin/CommitteeManagement";
import DevotionManagement from "@/components/admin/DevotionManagement";

export default function Admin() {
  const [activeSection, setActiveSection] = useState("analytics");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalMembers: 0,
    activeMembers: 0,
    totalProjects: 0,
    activeProjects: 0,
    totalDonations: 0,
    totalDonationAmount: 0,
    totalEvents: 0,
    upcomingEvents: 0,
    totalNewsArticles: 0,
    totalBooks: 0,
    totalSubscribers: 0,
    activeSubscribers: 0,
  });

  useEffect(() => {
    // Check if already authenticated (stored in sessionStorage)
    const authStatus = sessionStorage.getItem("admin_authenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
      loadAnalytics();
    }
    setIsLoading(false);
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const handler = () => loadAnalytics();
    window.addEventListener("admin-data-changed", handler);
    return () => window.removeEventListener("admin-data-changed", handler);
  }, [isAuthenticated]);

  const loadAnalytics = async () => {
    try {
      const response = await fetch(buildApiUrl("/api/admin/analytics"));
      const data = await response.json();
      if (data) {
        console.log("Analytics data refreshed:", data);
        setAnalytics({
          totalMembers: data.totalMembers || 0,
          activeMembers: data.activeMembers || 0,
          totalProjects: data.totalProjects || 0,
          activeProjects: data.activeProjects || 0,
          totalDonations: data.totalDonations || 0,
          totalDonationAmount: data.totalDonationAmount || 0,
          totalEvents: data.totalEvents || 0,
          upcomingEvents: data.upcomingEvents || 0,
          totalNewsArticles: data.totalNewsArticles || 0,
          totalBooks: data.totalBooks || 0,
          totalSubscribers: data.totalSubscribers || 0,
          activeSubscribers: data.activeSubscribers || 0,
        });
      }
    } catch (error) {
      console.error("Error loading analytics:", error);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simple authentication: Username "SYPE Ministry" and Password "Admin123"
    const validUsername = "SYPE Ministry";
    const validPassword = "Admin123";

    if (username.trim() === validUsername && password === validPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_authenticated", "true");
      setUsername("");
      setPassword("");
    } else {
      setError("Invalid username or password");
    }
    setIsLoading(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_authenticated");
    setUsername("");
    setPassword("");
    setError("");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f3ee] font-ui">
        <p className="text-sm text-slate-600">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <SEO
          title="Admin Login - SYPE Ministry"
          description="SYPE Ministry admin sign in"
          noindex
        />
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#172b45] px-4 py-10 font-ui">
          <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
          <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-sky/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative grid w-full max-w-4xl overflow-hidden rounded-sm border border-white/10 bg-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.65)] md:grid-cols-[1.05fr_1fr]">
            {/* Brand panel */}
            <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1b3554] via-[#243f60] to-[#172b45] p-9 text-white md:flex">
              <div className="asi-dots pointer-events-none absolute inset-0 opacity-30" />
              <div className="relative">
                <img
                  src="/Images/sype-logo.webp"
                  alt="SYPE Ministry Logo"
                  className="mb-8 h-16 w-auto object-contain"
                />
                <p className="font-ui text-[0.66rem] font-bold uppercase tracking-[0.24em] text-accent">
                  SYPE Ministry
                </p>
                <h2 className="asi-display mt-3 text-[1.9rem] leading-tight !text-white">
                  Ministry Admin Console
                </h2>
                <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-white/75">
                  Manage members, news, devotions, projects, events, donations,
                  resources, and communications from one calm workspace.
                </p>
              </div>

              <div className="relative mt-10 space-y-3">
                {[
                  "Publish and update ministry content",
                  "Track members, giving, and events",
                  "Send updates to members and subscribers",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-[0.85rem] text-white/85">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/"
                className="relative mt-10 inline-flex items-center gap-2 self-start border-b border-white/25 pb-1 text-[0.78rem] font-semibold text-white/80 transition-colors hover:border-accent hover:text-accent"
              >
                Back to SYPE Ministry website
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Sign-in form */}
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="mb-8 flex items-center gap-3 md:hidden">
                <img
                  src="/Images/sype-logo.webp"
                  alt="SYPE Ministry Logo"
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <p className="asi-display text-lg text-navy">SYPE Ministry</p>
                  <p className="font-ui text-[0.64rem] font-bold uppercase tracking-[0.2em] text-primary">
                    Admin Console
                  </p>
                </div>
              </div>

              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10 text-primary">
                <Shield className="h-5 w-5" />
              </span>
              <h1 className="asi-display mt-5 text-2xl text-navy sm:text-[1.8rem]">
                Admin Sign In
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Enter your admin credentials to access the dashboard.
              </p>

              <form onSubmit={handleLogin} className="mt-7 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="rounded-sm border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="username"
                    className="mb-2 block font-ui text-[0.8rem] font-semibold text-navy"
                  >
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    className="w-full rounded-sm border border-[#d9d2c5] bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-colors placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Enter username"
                    required
                    autoComplete="username"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block font-ui text-[0.8rem] font-semibold text-navy"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      className="w-full rounded-sm border border-[#d9d2c5] bg-white py-2.5 pl-3.5 pr-11 text-sm text-navy outline-none transition-colors placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="Enter password"
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-slate-500 transition-colors hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" aria-hidden />
                      ) : (
                        <Eye className="h-5 w-5" aria-hidden />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-navy px-4 font-ui text-sm font-bold text-white transition-all duration-200 hover:bg-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60"
                  disabled={isLoading}
                >
                  {isLoading ? "Logging in..." : "Sign In"}
                  {!isLoading && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Create a simple user object for AdminLayout
  const adminUser = {
    id: "admin",
    email: "sypeministry@gmail.com",
    user_metadata: {
      full_name: "SYPE Ministry Admin",
    },
  };

  // Sidebar menu items
  const menuItems = [
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "members", label: "Members", icon: Users },
    { id: "news", label: "News", icon: Newspaper },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "events", label: "Events", icon: Calendar },
    { id: "donations", label: "Donations", icon: DollarSign },
    { id: "faqs", label: "FAQs", icon: HelpCircle },
    { id: "books", label: "Books", icon: BookOpen },
    { id: "devotions", label: "Devotions", icon: BookMarked },
    { id: "committee", label: "Committee", icon: UsersRound },
    { id: "communication", label: "Communication", icon: Mail },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Sidebar component
  const sidebar = (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#172b45] text-white">
      <div className="asi-dots pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute -right-16 top-24 h-48 w-48 rounded-full bg-sky/15 blur-3xl" />

      {/* Sidebar Header */}
      <div className="relative border-b border-white/10 px-5 py-6">
        <Link to="/" className="flex items-center gap-3.5 transition-opacity hover:opacity-85">
          <img
            src="/Images/sype-logo.webp"
            alt="SYPE Ministry Logo"
            className="h-12 w-auto shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="asi-display text-[1.05rem] leading-tight !text-white">SYPE Ministry</p>
            <p className="mt-1 font-ui text-[0.62rem] font-bold uppercase tracking-[0.18em] text-accent">
              Admin Console
            </p>
          </div>
        </Link>
      </div>

      <p className="relative px-5 pb-2 pt-5 font-ui text-[0.62rem] font-bold uppercase tracking-[0.22em] text-white/45">
        Workspace
      </p>

      {/* Sidebar Menu */}
      <nav className="relative flex-1 space-y-1 overflow-y-auto px-3 pb-5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveSection(item.id);
                // Close mobile sidebar when a link is clicked
                setIsMobileSidebarOpen(false);
              }}
              className={`group flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left font-ui text-[0.86rem] font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-white/10 text-white shadow-[inset_3px_0_0_0_#c3a255]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 transition-colors ${
                  isActive ? "text-accent" : "text-white/55 group-hover:text-white"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="relative border-t border-white/10 px-5 py-4 text-[0.72rem] text-white/55">
        Signed in as
        <span className="mt-0.5 block truncate font-semibold text-white/85">
          sypeministry@gmail.com
        </span>
      </div>
    </div>
  );

  // Mobile sidebar (sheet)
  const mobileSidebar = (
    <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#d9d2c5] bg-white text-navy transition-colors hover:border-primary hover:text-primary md:hidden"
          aria-label="Open admin menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 border-0 bg-[#172b45] p-0 text-white">
        {sidebar}
      </SheetContent>
    </Sheet>
  );

  // Render content based on active section
  const renderContent = () => {
    switch (activeSection) {
      case "analytics":
        return <AnalyticsDashboard analytics={analytics} onRefresh={loadAnalytics} />;
      case "members":
        return <MemberManagement />;
      case "news":
        return <NewsManagement />;
      case "projects":
        return <ProjectManagement />;
      case "events":
        return <EventManagement />;
      case "donations":
        return <DonationManagement />;
      case "faqs":
        return <FAQManagement />;
      case "books":
        return <BookManagement />;
      case "devotions":
        return <DevotionManagement />;
      case "committee":
        return <CommitteeManagement />;
      case "communication":
        return <Communication />;
      case "settings":
        return <SettingsManagement />;
      default:
        return <AnalyticsDashboard analytics={analytics} onRefresh={loadAnalytics} />;
    }
  };

  const activeLabel = menuItems.find((item) => item.id === activeSection)?.label || "Analytics";

  return (
    <AdminLayout user={adminUser} onLogout={handleLogout} sidebar={sidebar}>
      <div className="px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-[1400px] space-y-6">
          {/* Page header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e7e1d6] pb-5">
            <div className="flex items-center gap-3">
              <div className="md:hidden">{mobileSidebar}</div>
              <div>
                <h1 className="asi-display text-[1.55rem] text-navy md:text-[1.9rem]">
                  Admin Dashboard
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Manage SYPE Ministry website content and operations
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-2 rounded-sm border border-[#e7e1d6] bg-white px-3 py-2 text-xs font-medium text-slate-600 sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-[#4f7d67]" />
                Viewing: <span className="font-semibold text-navy">{activeLabel}</span>
              </span>
            </div>
          </div>

          {/* Admin Features Content */}
          <div className="space-y-6">{renderContent()}</div>
        </div>
      </div>
    </AdminLayout>
  );
}
