import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  Clock,
  Compass,
  FolderOpen,
  GraduationCap,
  HandHeart,
  Heart,
  Library,
  MapPin,
  MessageCircle,
  Newspaper,
  Play,
  Rocket,
  Target,
  Users,
  Video,
} from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import Reveal, { StaggerReveal } from "@/components/Reveal";
import HeroSlider, { HeroSlide } from "@/components/HeroSlider";
import HScroll from "@/components/HScroll";
import { useApiList } from "@/hooks/useApiList";
import { buildApiUrl } from "@/lib/apiConfig";
import { checkIsBot } from "@/lib/utils/botDetection";
import type { Devotion, Event, NewsArticle } from "@/types/admin";

interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  description: string;
  videoId: string;
}

/* ── Animated counter ─────────────────────────────────────────────────── */
function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(() => (checkIsBot() ? value : 0));

  useEffect(() => {
    if (!inView) return;
    if (checkIsBot() || value <= 0) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return <span ref={ref}>{display.toLocaleString()}</span>;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr || "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

type StripTone = "white" | "ivory" | "mist" | "parchment";

const stripToneStyles: Record<StripTone, string> = {
  white: "bg-white",
  ivory: "bg-[#f5f3ee]",
  mist: "bg-gradient-to-b from-[#e9f0f5] via-[#f5f8fa] to-[#fbfcfd]",
  parchment: "bg-gradient-to-br from-[#f7f3ea] via-[#f9f6ef] to-[#f1ebdd]",
};

/* ── Side-labelled strip wrapper (ASI pattern) ────────────────────────── */
function StripSection({
  label,
  id,
  tone = "white",
  children,
}: {
  label: string;
  id?: string;
  tone?: StripTone;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden border-0 py-14 shadow-none md:py-16 ${stripToneStyles[tone]}`}
    >
      <div className="asi-shell relative">
        <Reveal direction="up">
          <h2 className="asi-display mb-8 text-3xl text-navy md:text-[2.35rem]">{label}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function EmptyStrip({ message, icon: Icon }: { message: string; icon: any }) {
  return (
    <div className="flex items-center gap-3 bg-[#fbfaf8] px-5 py-8 text-slate-600">
      <Icon className="h-8 w-8 text-primary/60" />
      <p className="text-sm">{message}</p>
    </div>
  );
}

/* ── "How Do We Help You?" groups (ASI-inspired) ──────────────────────── */
const helpGroups = [
  {
    title: "Discover",
    items: [
      { icon: Compass, title: "Why We Exist?", desc: "Explore SYPE's origins, mission, and impact.", href: "/about" },
      { icon: Newspaper, title: "News", desc: "Read the latest SYPE news and project updates.", href: "/news" },
      { icon: BookOpen, title: "Devotions", desc: "Grow daily through prayer and spiritual reflection.", href: "/devotions" },
      { icon: Library, title: "Library", desc: "Access books, health resources, and evangelism materials.", href: "/library" },
    ],
  },
  {
    title: "Engage",
    items: [
      { icon: Users, title: "Young Professionals", desc: "A community of alumni and students on mission for Christ.", href: "/membership" },
      { icon: Building2, title: "Departments", desc: "Discover the teams that drive our ministry forward.", href: "/departments" },
      { icon: Video, title: "Videos & Multimedia", desc: "Watch sermons, teachings, and ministry event clips.", href: "/videos" },
      { icon: GraduationCap, title: "Training Program", desc: "Grow through mentorship and our WhatsApp community.", href: "/#home-training" },
    ],
  },
  {
    title: "Participate",
    items: [
      { icon: Users, title: "Membership", desc: "Become a member to connect, grow, and serve.", href: "/membership" },
      { icon: FolderOpen, title: "Projects", desc: "Explore our evangelical projects and past successes.", href: "/projects" },
      { icon: HandHeart, title: "Donations", desc: "Partner with us to produce impactful evangelical content.", href: "/donations" },
      { icon: Rocket, title: "Events", desc: "Join mission camps, programs, and upcoming events.", href: "/#home-events" },
    ],
  },
];

export default function Home() {
  /* Data */
  const { data: newsRaw, loading: newsLoading } = useApiList<NewsArticle>("/api/news?limit=10");
  const { data: eventsRaw, loading: eventsLoading } = useApiList<Event>("/api/events?limit=10");
  const { data: devotionsRaw, loading: devotionsLoading } = useApiList<Devotion>("/api/devotions?limit=10");
  const { data: videosRaw, loading: videosLoading } = useApiList<YouTubeVideo>("/api/youtube/latest?limit=10");

  const [impactStats, setImpactStats] = useState({
    members: 0,
    projects: 0,
    mediaResources: 0,
  });

  useEffect(() => {
    let mounted = true;
    const fetchStats = async () => {
      try {
        const [analyticsRes, devotionsRes, booksRes, youtubeRes, projectsRes, eventsRes] = await Promise.all([
          fetch(buildApiUrl("/api/admin/analytics")),
          fetch(buildApiUrl("/api/devotions?limit=500")),
          fetch(buildApiUrl("/api/books")),
          fetch(buildApiUrl("/api/youtube/latest?limit=50")),
          fetch(buildApiUrl("/api/projects")),
          fetch(buildApiUrl("/api/events?limit=500")),
        ]);
        const [analytics, devotions, books, youtube, projects, events] = await Promise.all([
          analyticsRes.ok ? analyticsRes.json() : null,
          devotionsRes.ok ? devotionsRes.json() : [],
          booksRes.ok ? booksRes.json() : [],
          youtubeRes.ok ? youtubeRes.json() : [],
          projectsRes.ok ? projectsRes.json() : [],
          eventsRes.ok ? eventsRes.json() : [],
        ]);
        if (!mounted) return;
        setImpactStats({
          members: analytics?.totalMembers ?? 0,
          projects:
            (Array.isArray(projects) ? projects.length : 0) +
            (Array.isArray(events) ? events.length : 0),
          mediaResources:
            (Array.isArray(devotions) ? devotions.length : 0) +
            (Array.isArray(books) ? books.length : 0) +
            (Array.isArray(youtube) ? youtube.length : 0),
        });
      } catch {
        /* keep previous stats */
      }
    };
    fetchStats();
    const interval = window.setInterval(fetchStats, 5 * 60 * 1000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  const prayerProgramsCount = useMemo(() => {
    const baseYear = 2020;
    const yearsCount = Math.max(0, new Date().getFullYear() - baseYear + 1);
    return yearsCount * 5;
  }, []);

  const news = useMemo(
    () =>
      [...newsRaw].sort(
        (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
      ),
    [newsRaw]
  );
  const events = useMemo(
    () => [...eventsRaw].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [eventsRaw]
  );
  const devotions = useMemo(
    () => [...devotionsRaw].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [devotionsRaw]
  );

  /* Hero slides: featured news with images + evergreen ministry slides */
  const slides = useMemo<HeroSlide[]>(() => {
    const list: HeroSlide[] = [];
    news
      .filter((n) => n.image)
      .slice(0, 3)
      .forEach((n) => {
        list.push({
          id: `news-${n.id}`,
          title: n.title,
          caption: n.excerpt?.slice(0, 130),
          image: n.image,
          href: `/news/${n.id}`,
          cta: "Read Story",
        });
      });

    list.push(
      {
        id: "mission",
        title: "Equipping Young Professionals for Evangelism",
        caption:
          "Seventh-day Adventist Young Professionals united to spread the Gospel through talents, professions, and service.",
        href: "/membership",
        cta: "Join the Ministry",
      },
      {
        id: "devotion",
        title: "Daily Devotion Program",
        caption:
          "Start every morning with prayer, reflection, and Ellen G. White's teachings on evangelism.",
        href: "/devotions",
        cta: "Explore Devotions",
      },
      {
        id: "give",
        title: "Support Evangelism in Kigali and Beyond",
        caption:
          "Your partnership enables impactful evangelical content, missions, and outreach programs.",
        href: "/donations",
        cta: "Support Evangelism",
      }
    );

    return list;
  }, [news]);

  const showNewsSkeleton = newsLoading && news.length === 0;
  const showEventsSkeleton = eventsLoading && events.length === 0;
  const showDevotionsSkeleton = devotionsLoading && devotions.length === 0;
  const showVideosSkeleton = videosLoading && videosRaw.length === 0;

  return (
    <Layout>
      <SEO
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SYPE Ministry",
          url: "https://sypeministry.org",
          logo: "https://www.sypeministry.org/sype-logo.webp",
          sameAs: [
            "https://www.facebook.com/sypesda",
            "https://www.youtube.com/@sypeministry5276",
            "https://www.instagram.com/sype_ministry/",
          ],
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+250780430990",
            contactType: "customer service",
            email: "sypeministry@gmail.com",
          },
        }}
      />

      {/* ══════════ HERO — dark navy band with slider (ASI pattern) ══════════ */}
      <section id="home-hero" className="relative overflow-hidden bg-[#172b45] pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="asi-dots pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-royal/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-sky/15 blur-3xl" />

        <div className="asi-shell relative">
          <HeroSlider slides={slides} />

          <div className="mt-8 grid items-start gap-8 md:mt-10 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="up" delay={0.1}>
              <h1 className="asi-display text-[1.55rem] leading-tight text-white sm:text-[1.9rem] md:text-[2.3rem] lg:text-[2.7rem]">
                Equipping Young Professionals for Evangelism
              </h1>
            </Reveal>

            <Reveal direction="up" delay={0.25}>
              <p className="asi-body text-base leading-relaxed text-white/80 md:text-lg">
                SYPE is a ministry uniting alumni and students from Adventist
                Associations in public universities in Kigali and beyond, dedicated
                to structured, consistent, and impactful evangelism through talents,
                professions, and service.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/membership" className="asi-gold-btn">
                  Join the Ministry
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/donations" className="asi-outline-btn">
                  <Heart className="h-4 w-4" />
                  Support Evangelism
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════ LATEST NEWS — side-labelled horizontal strip ══════════ */}
      <StripSection id="home-news" label="Latest News">
        {showNewsSkeleton ? (
          <div className="flex gap-4 overflow-hidden">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-[300px] shrink-0 animate-pulse md:w-[352px]">
                <div className="aspect-[8/7] rounded-sm bg-muted" />
                <div className="mt-4 h-4 w-4/5 rounded bg-muted" />
                <div className="mt-2 h-4 w-3/5 rounded bg-muted" />
              </div>
            ))}
          </div>
        ) : news.length === 0 ? (
          <EmptyStrip message="No news articles published yet. Check back soon for ministry updates." icon={Newspaper} />
        ) : (
          <HScroll label="Latest news">
            {news.map((article, i) => (
              <Reveal
                key={article.id}
                direction="up"
                delay={Math.min(i, 4) * 0.07}
                className="w-[290px] sm:w-[320px] md:w-[352px]"
              >
                <Link
                  to={`/news/${article.id}`}
                  className="group flex h-full flex-col rounded-sm border border-transparent p-2 transition-all duration-300 hover:border-[#e4dfd4] hover:bg-[#faf9f6] hover:shadow-[0_20px_45px_-26px_rgba(23,43,69,0.35)]"
                >
                  <div className="asi-card-media relative aspect-[8/7] w-full rounded-sm">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="asi-dots flex h-full w-full items-center justify-center bg-gradient-to-br from-[#172b45] to-[#5b7e99]">
                        <Newspaper className="h-14 w-14 text-white/75" strokeWidth={1.4} />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-sm bg-white/90 px-2.5 py-1 font-ui text-[0.62rem] font-bold uppercase tracking-[0.12em] text-primary shadow-sm backdrop-blur-sm">
                      {formatDate(article.publishDate)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col pt-4">
                    <span className="font-ui text-[0.64rem] font-bold uppercase tracking-[0.22em] text-primary">
                      News
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 font-ui text-[1.05rem] font-bold leading-snug text-ink transition-colors group-hover:text-primary md:text-[1.2rem]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.92rem] leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                    <p className="mt-auto pt-3 font-ui text-[0.78rem] font-semibold text-slate-600">
                      {article.author || "SYPE Communication"}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}

            <Reveal direction="up" delay={0.2} className="w-[240px]">
              <Link
                to="/news"
                className="group relative flex h-full min-h-[300px] flex-col items-start justify-end overflow-hidden rounded-sm bg-gradient-to-br from-[#172b45] via-[#2e4a67] to-[#405d82] p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(23,43,69,0.45)]"
              >
                <span className="asi-dots absolute inset-0 opacity-40" />
                <span className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                  <Newspaper className="h-5 w-5" />
                </span>
                <h3 className="asi-display relative text-2xl text-white">More News</h3>
                <span className="asi-link-arrow relative mt-3 !text-white/85 group-hover:!text-accent">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </HScroll>
        )}
      </StripSection>

      {/* ══════════ LATEST EVENTS — side-labelled strip on light grey ══════════ */}
      <StripSection id="home-events" label="Latest Events" tone="ivory">
        {showEventsSkeleton ? (
          <div className="flex gap-4 overflow-hidden">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-[300px] shrink-0 animate-pulse md:w-[340px]">
                <div className="aspect-[8/7] rounded-sm bg-white" />
                <div className="mt-4 h-4 w-4/5 rounded bg-white" />
              </div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <EmptyStrip message="No events scheduled right now. Follow us for upcoming mission camps and programs." icon={CalendarDays} />
        ) : (
          <HScroll label="Latest events">
            {events.map((event, i) => {
              const d = new Date(event.date);
              const valid = !Number.isNaN(d.getTime());
              const day = valid ? d.getDate().toString().padStart(2, "0") : "—";
              const month = valid ? d.toLocaleDateString("en-US", { month: "short" }) : "";
              const year = valid ? d.getFullYear() : "";
              return (
                <Reveal
                  key={event.id}
                  direction="up"
                  delay={Math.min(i, 4) * 0.07}
                  className="w-[290px] sm:w-[320px] md:w-[340px]"
                >
                  <Link
                    to={`/events/${event.id}`}
                    className="group flex h-full flex-col rounded-sm border border-[#e7e0d4] bg-white/60 p-2 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_22px_45px_-26px_rgba(23,43,69,0.32)]"
                  >
                    <div className="relative flex aspect-[8/7] w-full flex-col justify-between overflow-hidden rounded-sm border-b-2 border-accent/70 bg-gradient-to-br from-[#172b45] via-[#2e4a67] to-[#405d82] p-5 text-white">
                      <span className="asi-dots absolute inset-0 opacity-40" />
                      <span className="relative z-10 font-ui text-[0.68rem] font-bold uppercase tracking-[0.22em] text-accent">
                        {event.category || "Ministry Event"}
                      </span>
                      <CalendarDays className="absolute right-5 top-5 h-8 w-8 text-white/25" strokeWidth={1.4} />
                      <div className="relative z-10">
                        <div className="asi-display text-6xl leading-none text-white">{day}</div>
                        <div className="mt-1 font-ui text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                          {month} {year}
                        </div>
                      </div>
                    </div>
                    <div className="pt-4">
                      <h3 className="line-clamp-2 font-ui text-[1.05rem] font-bold leading-snug text-ink transition-colors group-hover:text-primary md:text-[1.15rem]">
                        {event.title}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-[0.85rem] text-slate-600">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        {event.time || "Time TBA"}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-[0.85rem] text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        <span className="line-clamp-1">{event.location || "Kigali, Rwanda"}</span>
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}

            <Reveal direction="up" delay={0.2} className="w-[240px]">
              <Link
                to="/projects"
                className="group flex h-full min-h-[280px] flex-col items-start justify-end rounded-sm border border-[#e7e0d4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-26px_rgba(23,43,69,0.32)]"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <h3 className="asi-display text-2xl text-navy">All Events</h3>
                <span className="asi-link-arrow mt-3">
                  Explore Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </HScroll>
        )}
      </StripSection>

      {/* ══════════ MEDIA — video carousel strip ══════════ */}
      <StripSection id="home-videos" label="Media" tone="mist">
        {showVideosSkeleton ? (
          <div className="flex gap-4 overflow-hidden">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-[300px] shrink-0 animate-pulse md:w-[352px]">
                <div className="aspect-[16/10] rounded-sm bg-muted" />
                <div className="mt-4 h-4 w-4/5 rounded bg-muted" />
              </div>
            ))}
          </div>
        ) : videosRaw.length === 0 ? (
          <EmptyStrip message="No videos available yet. Visit our YouTube channel for the latest messages." icon={Play} />
        ) : (
          <HScroll label="Latest videos">
            {videosRaw.map((video, i) => (
              <Reveal
                key={video.id || video.videoId}
                direction="up"
                delay={Math.min(i, 4) * 0.07}
                className="w-[290px] sm:w-[320px] md:w-[352px]"
              >
                <a
                  href={`https://www.youtube.com/watch?v=${video.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-sm border border-transparent p-2 transition-all duration-300 hover:border-[#dce4ea] hover:bg-[#f5f8fa] hover:shadow-[0_20px_45px_-26px_rgba(23,43,69,0.32)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-navy">
                    <img
                      src={video.thumbnail || `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-navy/20 transition-colors group-hover:bg-navy/35" />
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-navy">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                    <span className="absolute bottom-3 left-3 rounded bg-navy/80 px-2 py-0.5 font-ui text-[0.62rem] font-bold uppercase tracking-widest text-accent">
                      Video
                    </span>
                  </div>
                  <div className="pt-4">
                    <h3 className="line-clamp-2 font-ui text-[1.02rem] font-bold leading-snug text-ink transition-colors group-hover:text-primary">
                      {video.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.88rem] leading-relaxed text-slate-600">
                      {video.description}
                    </p>
                    <p className="mt-2 text-[0.9rem] font-medium text-primary">
                      {formatDate(video.publishedAt)}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}

            <Reveal direction="up" delay={0.2} className="w-[240px]">
              <a
                href="https://www.youtube.com/@sypeministry5276"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-[280px] flex-col items-start justify-end rounded-sm border border-[#d6e2ea] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-26px_rgba(23,43,69,0.32)]"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                  <Video className="h-5 w-5" />
                </span>
                <h3 className="asi-display text-2xl text-navy">More Videos</h3>
                <span className="asi-link-arrow mt-3">
                  Visit YouTube
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          </HScroll>
        )}
      </StripSection>

      {/* ══════════ DEVOTIONS — side-labelled strip on light grey ══════════ */}
      <StripSection id="home-devotions" label="Devotions" tone="parchment">
        {showDevotionsSkeleton ? (
          <div className="flex gap-4 overflow-hidden">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-[300px] shrink-0 animate-pulse md:w-[352px]">
                <div className="aspect-[8/7] rounded-sm bg-white" />
                <div className="mt-4 h-4 w-4/5 rounded bg-white" />
              </div>
            ))}
          </div>
        ) : devotions.length === 0 ? (
          <EmptyStrip message="No devotions published yet. Join us daily at 6:00 AM – 7:00 AM." icon={BookOpen} />
        ) : (
          <HScroll label="Latest devotions">
            {devotions.map((devotion, i) => (
              <Reveal
                key={devotion.id}
                direction="up"
                delay={Math.min(i, 4) * 0.07}
                className="w-[290px] sm:w-[320px] md:w-[352px]"
              >
                <Link
                  to={`/devotions/${devotion.id}`}
                  className="group flex h-full flex-col rounded-sm border border-transparent p-2 transition-all duration-300 hover:border-[#e4dac7] hover:bg-white hover:shadow-[0_20px_45px_-26px_rgba(23,43,69,0.3)]"
                >
                  <div className="asi-card-media aspect-[8/7] w-full rounded-sm">
                    {devotion.image ? (
                      <img
                        src={devotion.image}
                        alt={devotion.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="asi-dots flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2e4a67] via-[#405d82] to-[#5b7e99]">
                        <BookOpen className="h-14 w-14 text-white/75" strokeWidth={1.4} />
                      </div>
                    )}
                  </div>
                  <div className="pt-4">
                    <span className="font-ui text-[0.66rem] font-bold uppercase tracking-[0.2em] text-primary">
                      Daily Devotion
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 font-ui text-[1.05rem] font-bold leading-snug text-ink transition-colors group-hover:text-primary md:text-[1.15rem]">
                      {devotion.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.92rem] leading-relaxed text-slate-600">
                      {devotion.excerpt}
                    </p>
                    <p className="mt-2 text-[0.9rem] font-medium text-primary">
                      {formatDate(devotion.date)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}

            <Reveal direction="up" delay={0.2} className="w-[240px]">
              <Link
                to="/devotions"
                className="group flex h-full min-h-[280px] flex-col items-start justify-end rounded-sm border border-[#e7dfd0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-26px_rgba(23,43,69,0.3)]"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h3 className="asi-display text-2xl text-navy">All Devotions</h3>
                <span className="asi-link-arrow mt-3">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </HScroll>
        )}
      </StripSection>

      {/* ══════════ HOW DO WE HELP YOU? — dark navy band (ASI pattern) ══════════ */}
      <section id="home-help" className="relative overflow-hidden bg-[#172b45] py-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.12) 1.4px, transparent 1.4px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-sky/15 blur-3xl" />

        <div className="asi-shell relative">
          <Reveal direction="up">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="asi-display text-3xl text-white md:text-[2.6rem]">
                How Do We Help You?
              </h2>
              <p className="asi-body mx-auto mt-4 max-w-2xl text-base !text-white/85 md:text-lg">
                SYPE empowers young professionals and members through training,
                mentorship, projects, and evangelism opportunities.
              </p>
            </div>
          </Reveal>

          <div className="space-y-10 md:space-y-12">
            {helpGroups.map((group, gi) => (
              <Reveal key={group.title} direction="up" delay={gi * 0.08}>
                <div className="grid gap-5 md:grid-cols-[185px_1fr] md:gap-8 lg:grid-cols-[210px_1fr]">
                  {/* Group label */}
                  <div className="flex flex-col gap-2 md:items-start">
                    <span className="hidden h-[3px] w-8 shrink-0 bg-accent md:block" />
                    <h3 className="asi-display whitespace-nowrap text-2xl !text-white md:text-[1.45rem] lg:text-[1.6rem]">
                      {group.title}
                    </h3>
                  </div>

                  {/* Cards */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {group.items.map((item, ii) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={item.title}
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.5, delay: ii * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            to={item.href}
                            className="group flex h-full items-start gap-4 rounded-sm bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(23,43,69,0.4)]"
                          >
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-accent group-hover:text-navy">
                              <Icon className="h-6 w-6" strokeWidth={1.7} />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-ui text-[1.05rem] font-bold text-navy transition-colors group-hover:text-primary">
                                {item.title}
                              </span>
                              <span className="mt-1 block text-[0.86rem] leading-relaxed text-slate-600">
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ EVANGELICAL IMPACT — animated counters ══════════ */}
      <section id="home-impact" className="bg-white py-16 md:py-20">
        <div className="asi-shell">
          <Reveal direction="up">
            <div className="mb-12 text-center">
              <h2 className="asi-display text-3xl md:text-[2.6rem]">Evangelical Impact</h2>
              <p className="asi-body mx-auto mt-3 max-w-2xl text-base">
                God is working through the talents and professions of young
                professionals across Kigali and beyond.
              </p>
            </div>
          </Reveal>

          <StaggerReveal
            className="grid grid-cols-2 gap-8 md:gap-6 lg:grid-cols-4"
            stagger={0.12}
          >
            {[
              { label: "Active Members", value: impactStats.members, icon: Users },
              { label: "Evangelical Projects", value: impactStats.projects, icon: Rocket },
              { label: "Media Resources", value: impactStats.mediaResources, icon: BookOpen },
              { label: "Prayer & Outreach Programs", value: prayerProgramsCount, icon: Target },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group flex flex-col items-center rounded-sm border border-border bg-white px-4 py-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_50px_-25px_rgba(23,43,69,0.28)]"
                >
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <p className="asi-stat-num">
                    <AnimatedNumber value={stat.value} />
                  </p>
                  <p className="mt-2 font-ui text-[0.82rem] font-semibold uppercase tracking-wide text-slate-600">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </StaggerReveal>
        </div>
      </section>

      {/* ══════════ DAILY DEVOTION PROGRAM ══════════ */}
      <section id="home-daily-devotions" className="relative overflow-hidden bg-[#eef2ef] py-16 md:py-20">
        <div className="asi-shell">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <Reveal direction="up" className="lg:col-span-4">
              <h2 className="asi-display text-3xl md:text-[2.4rem]">
                Daily Devotion Program
              </h2>
              <p className="asi-body mt-4 text-base leading-relaxed">
                Join us every day from 6:00 AM to 7:00 AM for an hour of prayer
                and spiritual reflection. Our daily devotion program is guided by
                Jesus&apos; methods and Ellen G. White&apos;s teachings on Evangelism
                (Ivugabutumwa).
              </p>

              <div className="mt-6 space-y-3 rounded-sm border border-border bg-white p-5">
                <p className="flex items-center gap-3 text-sm text-ink">
                  <Clock className="h-5 w-5 shrink-0 text-primary" />
                  <span>
                    <strong className="font-ui font-bold text-navy">When:</strong> Every
                    day, 6:00 AM – 7:00 AM
                  </span>
                </p>
                <p className="flex items-center gap-3 text-sm text-ink">
                  <MessageCircle className="h-5 w-5 shrink-0 text-primary" />
                  <span>
                    <strong className="font-ui font-bold text-navy">Where:</strong> WhatsApp
                    Community Group
                  </span>
                </p>
              </div>

              <Link to="/devotions" className="asi-link-arrow mt-6">
                Explore Devotions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {[
                {
                  icon: Heart,
                  title: "Prayer & Reflection",
                  desc: "Focused discussion about Jesus' evangelism methods and biblical principles for sharing faith.",
                },
                {
                  icon: BookOpen,
                  title: "Ellen G. White Study",
                  desc: "Explore insights from “Evangelism (Ivugabutumwa)” and apply them to modern ministry.",
                },
                {
                  icon: MessageCircle,
                  title: "Community Sharing",
                  desc: "Connect with other young professionals and share prayer requests together.",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} direction="up" delay={i * 0.1}>
                    <div className="group h-full rounded-sm border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_50px_-25px_rgba(23,43,69,0.28)]">
                      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                        <Icon className="h-6 w-6" strokeWidth={1.7} />
                      </span>
                      <h3 className="font-ui text-lg font-bold text-navy">{item.title}</h3>
                      <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TRAINING / WHATSAPP CTA ══════════ */}
      <section id="home-training" className="bg-white py-14 md:py-16">
        <div className="asi-shell">
          <Reveal direction="up">
            <div className="relative overflow-hidden rounded-sm bg-gradient-to-r from-[#172b45] via-[#2e4a67] to-[#405d82] p-7 md:p-10">
              <div className="asi-dots absolute inset-0 opacity-50" />
              <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sage text-white">
                    <MessageCircle className="h-7 w-7" />
                  </span>
                  <div>
                    <h3 className="asi-display text-2xl !text-white md:text-3xl">
                      Join Our Training Program
                    </h3>
                    <p className="asi-body mt-2 max-w-xl text-sm !text-white/85 md:text-base">
                      Connect with members on WhatsApp for training, mentorship, and
                      discussions on evangelism.
                    </p>
                  </div>
                </div>
                <a
                  href="https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="asi-sage-btn shrink-0 whitespace-nowrap"
                >
                  Join WhatsApp Group
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════ CLOSING CTA — dark navy band ══════════ */}
      <section id="home-cta" className="relative overflow-hidden bg-[#172b45] py-16 md:py-24">
        <div className="asi-dots absolute inset-0 opacity-50" />
        <motion.div
          className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-sky/15 blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="asi-shell relative text-center">
          <Reveal direction="up">
            <h2 className="asi-display mx-auto max-w-3xl text-3xl !text-white md:text-[2.8rem]">
              Ready to Make a Difference?
            </h2>
            <p className="asi-body mx-auto mt-4 max-w-2xl text-base !text-white/85 md:text-lg">
              Join SYPE Ministry and be part of a movement spreading the Gospel
              through your talents, profession, and service.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/membership" className="asi-gold-btn">
                Join SYPE Today
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/donations" className="asi-outline-btn">
                Support Evangelism
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
