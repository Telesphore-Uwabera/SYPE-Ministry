import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LogOut, Home, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import SEO from "./SEO";

interface AdminLayoutProps {
  children: ReactNode;
  user?: {
    email: string;
    user_metadata?: {
      full_name?: string;
    };
  } | null;
  onLogout: () => void;
  sidebar?: ReactNode;
}

export default function AdminLayout({ children, user, onLogout, sidebar }: AdminLayoutProps) {
  const initials = (user?.user_metadata?.full_name || user?.email || "SYPE")
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <div className="flex min-h-screen bg-[#f5f3ee] font-ui text-navy">
      <SEO
        title="Admin Dashboard - SYPE Ministry"
        description="SYPE Ministry Admin Dashboard - Manage website content and operations"
        noindex
      />

      {/* Desktop Sidebar */}
      {sidebar && (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col md:flex">
          {sidebar}
        </aside>
      )}

      {/* Main Content Area */}
      <div className={cn("flex min-h-screen min-w-0 flex-1 flex-col", sidebar && "md:pl-72")}>
        {/* Admin Header */}
        <header className="sticky top-0 z-30 w-full border-b border-[#e3ddd1] bg-[#fbfaf7]/95 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-4 md:px-8">
            {/* Mobile brand / desktop breadcrumb */}
            <Link
              to="/"
              className="flex items-center gap-2.5 transition-opacity hover:opacity-85 md:hidden"
            >
              <img
                src="/Images/sype-logo.webp"
                alt="SYPE Ministry Logo"
                className="h-10 w-auto object-contain"
              />
              <div className="leading-tight">
                <p className="asi-display text-[0.95rem] text-navy">SYPE Ministry</p>
                <p className="font-ui text-[0.62rem] font-bold uppercase tracking-[0.18em] text-primary">
                  Admin Console
                </p>
              </div>
            </Link>

            <div className="hidden items-center gap-2 font-ui text-[0.82rem] text-slate-500 md:flex">
              <Shield className="h-4 w-4 text-primary" />
              <span className="font-semibold text-navy">Admin</span>
              <span className="text-slate-400">/</span>
              <span>Ministry Dashboard</span>
            </div>

            {/* Right Side - User Info and Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {user && (
                <div className="hidden items-center gap-2.5 rounded-sm border border-[#e7e1d6] bg-white py-1.5 pl-1.5 pr-3 lg:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-ui text-[0.7rem] font-bold text-primary">
                    {initials || "SM"}
                  </span>
                  <div className="leading-tight">
                    <p className="font-ui text-[0.78rem] font-semibold text-navy">
                      {user.user_metadata?.full_name || "Admin"}
                    </p>
                    <p className="font-ui text-[0.68rem] text-slate-500">{user.email}</p>
                  </div>
                </div>
              )}

              <Link
                to="/"
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#d9d2c5] bg-white px-3 font-ui text-[0.78rem] font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
              >
                <Home className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">View Site</span>
              </Link>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-sm bg-navy px-3 font-ui text-[0.78rem] font-semibold text-white transition-colors hover:bg-primary"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
