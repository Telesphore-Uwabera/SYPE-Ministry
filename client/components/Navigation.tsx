import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  ChevronDown,
  Compass,
  Facebook,
  FolderOpen,
  GraduationCap,
  HandHeart,
  Heart,
  HelpCircle,
  Instagram,
  Library,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  Play,
  Rocket,
  Search,
  Users,
  Video,
  X,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { buildApiUrl } from "@/lib/apiConfig";

interface MegaCard {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  tone: 0 | 1 | 2 | 3;
}

interface NavGroup {
  id: string;
  label: string;
  cards: MegaCard[];
  links: { label: string; href: string }[];
}

interface SearchEntry {
  title: string;
  href: string;
  description: string;
  category: string;
  icon: LucideIcon;
}

const tones = [
  "from-[#172b45] via-[#2e4a67] to-[#405d82]",
  "from-[#405d82] via-[#5b7e99] to-[#7ca4bf]",
  "from-[#5b7e99] via-[#7ca4bf] to-[#172b45]",
  "from-[#223a55] via-[#5b7e99] to-[#7ca4bf]",
];

const navGroups: NavGroup[] = [
  {
    id: "discover",
    label: "Discover",
    cards: [
      { title: "Our Story", description: "Explore SYPE's origins, mission, and impact.", href: "/about", icon: Compass, tone: 0 },
      { title: "News", description: "Read the latest ministry news and project updates.", href: "/news", icon: Newspaper, tone: 1 },
      { title: "Devotions", description: "Grow daily through prayer and spiritual reflection.", href: "/devotions", icon: BookOpen, tone: 2 },
      { title: "Library", description: "Access ministry resources, books, and materials.", href: "/library", icon: Library, tone: 3 },
    ],
    links: [
      { label: "Daily Devotion Program", href: "/devotions" },
      { label: "Videos & Media", href: "/videos" },
      { label: "Frequently Asked Questions", href: "/faqs" },
    ],
  },
  {
    id: "engage",
    label: "Engage",
    cards: [
      { title: "Membership", description: "Become a member to connect, grow, and serve.", href: "/membership", icon: Users, tone: 0 },
      { title: "Departments", description: "See how our specialized teams advance the mission.", href: "/departments", icon: Building2, tone: 1 },
      { title: "Projects", description: "Discover evangelical projects and initiatives.", href: "/projects", icon: FolderOpen, tone: 2 },
      { title: "Training Program", description: "Join our WhatsApp community for training and discussion.", href: "/#home-training", icon: GraduationCap, tone: 3 },
    ],
    links: [
      { label: "Daily Devotion Program", href: "/#home-daily-devotions" },
      { label: "Videos & Multimedia", href: "/videos" },
      { label: "Contact the Ministry", href: "/contact" },
    ],
  },
  {
    id: "participate",
    label: "Participate",
    cards: [
      { title: "Donations", description: "Support evangelism through your financial partnership.", href: "/donations", icon: HandHeart, tone: 0 },
      { title: "Events", description: "See upcoming events, mission camps, and programs.", href: "/#home-events", icon: CalendarDays, tone: 1 },
      { title: "Projects", description: "Explore current and past evangelical projects.", href: "/projects", icon: Rocket, tone: 2 },
      { title: "Membership", description: "Join a community of young professionals on mission.", href: "/membership", icon: Heart, tone: 3 },
    ],
    links: [
      { label: "All Evangelical Projects", href: "/projects" },
      { label: "Support Evangelism", href: "/donations" },
      { label: "Join the Ministry", href: "/membership" },
    ],
  },
  {
    id: "about",
    label: "About",
    cards: [
      { title: "About Us", description: "History, purpose, mission, and core values of SYPE.", href: "/about", icon: Compass, tone: 0 },
      { title: "Leadership & Staff", description: "Meet the committee and department leadership.", href: "/about#about-committee", icon: Users, tone: 1 },
      { title: "Contact Us", description: "Get in touch by phone, email, or the contact form.", href: "/contact", icon: Mail, tone: 2 },
      { title: "FAQs", description: "Answers to common questions about SYPE Ministry.", href: "/faqs", icon: HelpCircle, tone: 3 },
    ],
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
      { label: "Cookies Policy", href: "/cookies" },
    ],
  },
];

const staticSearch: SearchEntry[] = [
  { title: "Home", href: "/", description: "Welcome to SYPE Ministry", category: "Pages", icon: Compass },
  { title: "About Us", href: "/about", description: "History, mission, vision, and core values", category: "Pages", icon: Compass },
  { title: "Our Story", href: "/about#about-story", description: "The history and growth of SYPE Ministry", category: "Sections", icon: BookOpen },
  { title: "Core Values", href: "/about#about-values", description: "Our guiding principles and values", category: "Sections", icon: BookOpen },
  { title: "Committee & Leadership", href: "/about#about-committee", description: "Leadership team and departments", category: "Sections", icon: Users },
  { title: "Membership", href: "/membership", description: "Join SYPE Ministry and become a member", category: "Pages", icon: Users },
  { title: "Donations", href: "/donations", description: "Support our evangelism efforts", category: "Pages", icon: HandHeart },
  { title: "Library", href: "/library", description: "Access ministry resources and materials", category: "Pages", icon: Library },
  { title: "News", href: "/news", description: "Latest news and announcements", category: "Pages", icon: Newspaper },
  { title: "Devotions", href: "/devotions", description: "Daily devotion program", category: "Pages", icon: BookOpen },
  { title: "Videos", href: "/videos", description: "Watch ministry videos and content", category: "Pages", icon: Video },
  { title: "Departments", href: "/departments", description: "Explore our ministry departments", category: "Pages", icon: Building2 },
  { title: "Projects", href: "/projects", description: "View our evangelical projects", category: "Pages", icon: FolderOpen },
  { title: "Contact", href: "/contact", description: "Get in touch with us", category: "Pages", icon: Mail },
  { title: "FAQs", href: "/faqs", description: "Frequently asked questions", category: "Pages", icon: HelpCircle },
  { title: "Daily Devotion Program", href: "/#home-daily-devotions", description: "Every day, 6:00 AM – 7:00 AM on WhatsApp", category: "Sections", icon: BookOpen },
  { title: "Training Program", href: "/#home-training", description: "WhatsApp training and discussion group", category: "Sections", icon: MessageCircle },
  { title: "Privacy Policy", href: "/privacy", description: "Privacy policy and data protection", category: "Legal", icon: BookOpen },
  { title: "Terms and Conditions", href: "/terms", description: "Terms of service", category: "Legal", icon: BookOpen },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/sypesda", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@sypeministry5276", icon: Youtube },
  { label: "Instagram", href: "https://www.instagram.com/sype_ministry/", icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
];

export default function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [dynamicSearch, setDynamicSearch] = useState<SearchEntry[]>([]);
  const [selected, setSelected] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  /* Scroll shrink */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close menus on route change */
  useEffect(() => {
    setMobileOpen(false);
    setActiveGroup(null);
    setSearchOpen(false);
    setQuery("");
  }, [location.pathname, location.hash]);

  /* Smooth-scroll to hash targets */
  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.replace("#", ""));
    const target = document.getElementById(id);
    if (!target) return;
    const t = window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  /* Lock body scroll while mobile drawer / search open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* Dynamic search entries */
  useEffect(() => {
    if (!searchOpen || dynamicSearch.length > 0) return;
    let mounted = true;
    (async () => {
      try {
        const [newsRes, devRes, evRes, bookRes] = await Promise.all([
          fetch(buildApiUrl("/api/news?limit=15")),
          fetch(buildApiUrl("/api/devotions?limit=15")),
          fetch(buildApiUrl("/api/events?limit=15")),
          fetch(buildApiUrl("/api/books")),
        ]);
        const [news, devs, evs, books] = await Promise.all([
          newsRes.ok ? newsRes.json() : [],
          devRes.ok ? devRes.json() : [],
          evRes.ok ? evRes.json() : [],
          bookRes.ok ? bookRes.json() : [],
        ]);
        if (!mounted) return;
        const entries: SearchEntry[] = [];
        if (Array.isArray(news))
          news.forEach((n: any) => {
            if (n?.id && n?.title)
              entries.push({ title: n.title, href: `/news/${n.id}`, description: n.excerpt || "News article", category: "News", icon: Newspaper });
          });
        if (Array.isArray(devs))
          devs.forEach((d: any) => {
            if (d?.id && d?.title)
              entries.push({ title: d.title, href: `/devotions/${d.id}`, description: d.excerpt || "Devotion", category: "Devotions", icon: BookOpen });
          });
        if (Array.isArray(evs))
          evs.forEach((e: any) => {
            if (e?.id && e?.title)
              entries.push({ title: e.title, href: `/events/${e.id}`, description: e.description || "Event", category: "Events", icon: CalendarDays });
          });
        if (Array.isArray(books))
          books.forEach((b: any) => {
            if (b?.id && b?.title)
              entries.push({ title: b.title, href: `/library/${b.id}`, description: b.description || "Library book", category: "Library", icon: Library });
          });
        setDynamicSearch(entries);
      } catch {
        /* ignore */
      }
    })();
    return () => {
      mounted = false;
    };
  }, [searchOpen, dynamicSearch.length]);

  /* Search filtering */
  const allSearch = useMemo(() => [...staticSearch, ...dynamicSearch], [dynamicSearch]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allSearch
      .filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query, allSearch]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  /* Keyboard shortcuts */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setActiveGroup(null);
        setMobileOpen(false);
      }
      if (e.key === "Enter" && searchOpen && results[selected]) {
        e.preventDefault();
        navigate(results[selected].href);
        setSearchOpen(false);
        setQuery("");
      }
      if (searchOpen && e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((p) => Math.min(p + 1, results.length - 1));
      }
      if (searchOpen && e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((p) => Math.max(p - 1, 0));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, results, selected, navigate]);

  useEffect(() => {
    if (searchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
  }, [searchOpen]);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  const active = navGroups.find((g) => g.id === activeGroup) || null;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled ? "bg-[#eae8e4]/95 shadow-[0_8px_30px_-14px_rgba(23,43,69,0.32)] backdrop-blur-md" : "bg-[#eae8e4]"
        )}
        onMouseLeave={() => setActiveGroup(null)}
      >
        <div className="asi-shell">
          <div
            className={cn(
              "flex items-center justify-between gap-4 transition-all duration-300",
              isScrolled ? "py-2" : "py-3 md:py-4"
            )}
          >
            {/* Logo + motto */}
            <Link to="/" className="group flex min-w-0 items-center gap-3" aria-label="SYPE Ministry home">
              <img
                src="/Images/sype-logo.webp"
                alt="SYPE Ministry Logo"
                className={cn(
                  "w-auto shrink-0 object-contain transition-all duration-300 group-hover:scale-105",
                  isScrolled ? "h-10 md:h-12" : "h-12 md:h-16 lg:h-[4.5rem]"
                )}
                loading="eager"
              />
              <span
                className={cn(
                  "asi-display hidden leading-tight text-navy transition-all duration-300 xl:block xl:text-[0.9rem] 2xl:text-[1rem]",
                  isScrolled && "2xl:max-w-none"
                )}
              >
                <span className="block whitespace-nowrap">Equipping Young Professionals</span>
                <span className="block whitespace-nowrap">for Evangelism</span>
              </span>
            </Link>

            {/* Desktop right cluster: nav links + utility actions on a single row */}
            <div className="hidden flex-1 items-center justify-end gap-4 lg:flex xl:gap-6">
              <nav aria-label="Main Menu" className="min-w-0">
                <ul className="flex items-center">
                  {navGroups.map((group) => (
                    <li
                      key={group.id}
                      className="shrink-0"
                      onMouseEnter={() => setActiveGroup(group.id)}
                      onFocus={() => setActiveGroup(group.id)}
                    >
                      <Link
                        to={group.cards[0].href}
                        className={cn(
                          "asi-nav-link gap-1 whitespace-nowrap !px-2.5 !text-[0.92rem] xl:!px-3.5 xl:!text-base",
                          activeGroup === group.id && "!text-primary",
                          group.cards.some((c) => isActive(c.href)) && "!text-primary"
                        )}
                        aria-haspopup="true"
                        aria-expanded={activeGroup === group.id}
                      >
                        {group.label}
                        <ChevronDown
                          size={15}
                          className={cn(
                            "shrink-0 transition-transform duration-300",
                            activeGroup === group.id && "rotate-180"
                          )}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <span className="h-6 w-px shrink-0 bg-navy/15" aria-hidden="true" />

              <div className="flex h-10 shrink-0 flex-row items-center gap-2 whitespace-nowrap text-[0.82rem] xl:gap-2.5">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex h-9 shrink-0 flex-row items-center justify-center gap-1.5 whitespace-nowrap rounded px-2.5 font-ui leading-none text-navy transition-colors hover:bg-white/70 hover:text-primary"
                  aria-label="Search the site"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
                    <Search size={16} className="block" />
                  </span>
                  <span className="inline-block whitespace-nowrap align-middle font-semibold leading-none">Search</span>
                  <kbd className="hidden h-5 shrink-0 items-center whitespace-nowrap rounded border border-navy/20 bg-white/60 px-1.5 font-ui text-[0.62rem] font-semibold leading-none text-navy/70 xl:inline-flex">
                    Ctrl K
                  </kbd>
                </button>
                <Link
                  to="/membership"
                  className="inline-flex h-9 shrink-0 flex-row items-center justify-center gap-1.5 whitespace-nowrap rounded px-2 font-ui leading-none text-navy transition-colors hover:bg-white/70 hover:text-primary"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
                    <Users size={15} className="block" />
                  </span>
                  <span className="inline-block whitespace-nowrap align-middle font-semibold leading-none">Join</span>
                </Link>
                <Link
                  to="/donations"
                  className="inline-flex h-9 shrink-0 flex-row items-center justify-center gap-1.5 whitespace-nowrap rounded bg-navy px-3.5 font-ui leading-none text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-navy"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
                    <Heart size={14} className="block fill-current" />
                  </span>
                  <span className="inline-block whitespace-nowrap align-middle font-bold leading-none">Donate</span>
                </Link>
              </div>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="rounded-md p-2 text-navy transition-colors hover:bg-white/70"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="rounded-md bg-navy p-2 text-white transition-colors hover:bg-primary"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? "close" : "open"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute left-0 right-0 top-full hidden lg:block"
              onMouseEnter={() => setActiveGroup(active.id)}
            >
              <div className="border-t-2 border-accent bg-white shadow-[0_30px_60px_-25px_rgba(23,43,69,0.35)]">
                <div className="asi-shell py-8">
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-9 grid grid-cols-2 gap-3">
                      {active.cards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                          <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.04 * i, duration: 0.3 }}
                          >
                            <Link
                              to={card.href}
                              className="asi-mega-card group flex h-full items-start gap-3.5 rounded-sm border border-border/80 bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_16px_34px_-22px_rgba(23,43,69,0.38)]"
                            >
                              <div
                                className={cn(
                                  "relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-gradient-to-br",
                                  tones[card.tone]
                                )}
                              >
                                <div className="asi-dots absolute inset-0 opacity-60" />
                                <Icon
                                  className="relative h-7 w-7 text-white/90 transition-transform duration-500 group-hover:scale-110"
                                  strokeWidth={1.5}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <h3 className="font-ui text-[0.98rem] font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                                  {card.title}
                                </h3>
                                <p className="mt-1 text-[0.8rem] leading-snug text-slate-600">{card.description}</p>
                                <span className="mt-2 block h-[3px] w-6 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                              </div>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="col-span-3 border-l border-border pl-6">
                      <p className="mb-3 font-ui text-[0.68rem] font-bold uppercase tracking-[0.2em] text-slate-500">
                        Quick Links
                      </p>
                      <ul className="space-y-1">
                        {active.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              to={link.href}
                              className="group flex items-center justify-between gap-2 rounded px-2 py-2 text-[0.86rem] font-medium text-navy transition-colors hover:bg-muted hover:text-primary"
                            >
                              {link.label}
                              <ArrowRight
                                size={14}
                                className="shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 border-t border-border pt-4">
                        <p className="mb-3 font-ui text-[0.68rem] font-bold uppercase tracking-[0.2em] text-slate-500">
                          Follow Us
                        </p>
                        <div className="flex items-center gap-2">
                          {socials.map((s) => {
                            const Icon = s.icon;
                            return (
                              <a
                                key={s.label}
                                href={s.href}
                                target={s.href === "https://www.linkedin.com/" ? undefined : "_blank"}
                                rel="noopener noreferrer"
                                aria-label={s.label}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-navy/5 text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy hover:text-accent"
                              >
                                <Icon size={15} />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "calc(100vh - 72px)" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full overflow-y-auto border-t-2 border-accent bg-white lg:hidden"
            >
              <div className="asi-shell py-5">
                <nav aria-label="Mobile menu">
                  <ul className="divide-y divide-border">
                    {navGroups.map((group) => {
                      const open = mobileSection === group.id;
                      return (
                        <li key={group.id}>
                          <button
                            type="button"
                            onClick={() => setMobileSection(open ? null : group.id)}
                            className="flex w-full items-center justify-between py-3.5 text-left font-ui text-base font-bold text-navy"
                            aria-expanded={open}
                          >
                            {group.label}
                            <ChevronDown
                              size={18}
                              className={cn("transition-transform duration-300", open && "rotate-180 text-primary")}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {open && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                                  {group.cards.map((card) => {
                                    const Icon = card.icon;
                                    return (
                                      <Link
                                        key={card.title}
                                        to={card.href}
                                        className="flex items-center gap-3 rounded-md p-2.5 transition-colors hover:bg-muted"
                                      >
                                        <span
                                          className={cn(
                                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white",
                                            tones[card.tone]
                                          )}
                                        >
                                          <Icon size={16} />
                                        </span>
                                        <span className="font-ui text-sm font-semibold text-navy">{card.title}</span>
                                      </Link>
                                    );
                                  })}
                                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 px-2.5 pt-1">
                                    {group.links.map((l) => (
                                      <Link
                                        key={l.label}
                                        to={l.href}
                                        className="text-[0.78rem] font-semibold text-primary hover:underline"
                                      >
                                        {l.label}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Link
                    to="/membership"
                    className="flex items-center justify-center gap-2 rounded bg-navy px-4 py-3 font-ui text-sm font-bold text-white"
                  >
                    <Users size={16} />
                    Join Ministry
                  </Link>
                  <Link
                    to="/donations"
                    className="asi-gold-btn !py-3 !text-[0.78rem]"
                  >
                    <Heart size={15} className="fill-current" />
                    Donate
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-navy">
                  <a href="tel:+250780430990" className="flex items-center gap-2">
                    <Phone size={15} className="text-primary" />
                    +250 780 430 990
                  </a>
                  <a href="mailto:sypeministry@gmail.com" className="flex items-center gap-2">
                    <Mail size={15} className="text-primary" />
                    sypeministry@gmail.com
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 z-[70] bg-navy/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: -24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="fixed inset-x-4 top-24 z-[80] mx-auto max-w-2xl overflow-hidden rounded-md bg-white shadow-2xl"
              role="dialog"
              aria-label="Search"
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-4">
                <Search size={20} className="text-primary" />
                <input
                  ref={searchInputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pages, news, devotions, projects..."
                  className="flex-1 bg-transparent font-body text-base text-navy outline-none placeholder:text-slate-500"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded p-1 text-slate-500 transition-colors hover:bg-muted hover:text-navy"
                  aria-label="Close search"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto">
                {query.trim() === "" ? (
                  <div className="px-6 py-10 text-center">
                    <Search size={40} className="mx-auto mb-3 text-slate-400" />
                    <p className="text-sm text-slate-600">Start typing to search SYPE Ministry…</p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      {["Membership", "Projects", "Devotions", "Donations", "News"].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setQuery(tag)}
                          className="rounded-full border border-border px-3 py-1 text-xs font-medium text-navy transition-colors hover:border-primary hover:text-primary"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : results.length === 0 ? (
                  <div className="px-6 py-10 text-center">
                    <p className="text-sm text-slate-600">
                      No results found for “<span className="font-semibold text-navy">{query}</span>”
                    </p>
                  </div>
                ) : (
                  <ul className="py-2">
                    {results.map((r, i) => {
                      const Icon = r.icon;
                      return (
                        <li key={`${r.href}-${i}`}>
                          <Link
                            to={r.href}
                            onMouseEnter={() => setSelected(i)}
                            onClick={() => {
                              setSearchOpen(false);
                              setQuery("");
                            }}
                            className={cn(
                              "flex items-center gap-3 px-4 py-3 transition-colors",
                              i === selected ? "bg-primary/5" : "hover:bg-muted"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-9 w-9 shrink-0 items-center justify-center rounded",
                                i === selected ? "bg-primary text-white" : "bg-muted text-navy"
                              )}
                            >
                              <Icon size={17} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-2">
                                <span className="truncate font-ui text-sm font-semibold text-navy">{r.title}</span>
                                <span className="rounded bg-muted px-1.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-wide text-slate-600">
                                  {r.category}
                                </span>
                              </span>
                              <span className="mt-0.5 line-clamp-1 text-xs text-slate-600">{r.description}</span>
                            </span>
                            <ArrowRight
                              size={15}
                              className={cn("shrink-0 text-slate-500", i === selected && "text-primary")}
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border bg-muted/50 px-4 py-2.5 text-[0.68rem] text-slate-600">
                <span className="flex items-center gap-2">
                  <kbd className="rounded border border-border bg-white px-1.5 py-0.5">↑</kbd>
                  <kbd className="rounded border border-border bg-white px-1.5 py-0.5">↓</kbd>
                  to navigate
                </span>
                <span className="flex items-center gap-2">
                  <kbd className="rounded border border-border bg-white px-1.5 py-0.5">Esc</kbd>
                  to close
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
