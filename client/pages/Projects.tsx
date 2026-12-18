import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StripSection, SectionIntro } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import {
  Play,
  FileText,
  Image as ImageIcon,
  Video,
  CheckCircle2,
  Clock,
  TrendingUp,
  Award,
  Filter,
  Target,
  Calendar,
  ArrowRight,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Event, Project } from "@/types/admin";
import { buildApiUrl } from "@/lib/apiConfig";
import { LoadingState } from "@/components/ui/LoadingState";

function categoryIcon(category: string) {
  switch (category) {
    case "Documentary":
      return <Video className="h-5 w-5" strokeWidth={1.7} />;
    case "Posters":
      return <ImageIcon className="h-5 w-5" strokeWidth={1.7} />;
    case "Articles":
      return <FileText className="h-5 w-5" strokeWidth={1.7} />;
    default:
      return <Play className="h-5 w-5" strokeWidth={1.7} />;
  }
}

function topicClass(topic: string) {
  switch (topic) {
    case "Prophecy":
    case "Gospel":
      return "bg-primary/10 text-primary";
    case "Gospel & Prophecy":
    case "Evangelism":
      return "bg-secondary/10 text-secondary";
    case "Health":
      return "bg-accent/20 text-[#7a5f1c]";
    default:
      return "bg-[#f1efe9] text-slate-600";
  }
}

function StatusChip({ status }: { status: string }) {
  if (status === "completed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-sm bg-sage/15 px-2.5 py-1 font-ui text-[0.66rem] font-bold uppercase tracking-[0.1em] text-sage">
        <CheckCircle2 className="h-3 w-3" />
        Completed
      </span>
    );
  }
  if (status === "planned") {
    return (
      <span className="inline-flex items-center gap-1 rounded-sm bg-[#f1efe9] px-2.5 py-1 font-ui text-[0.66rem] font-bold uppercase tracking-[0.1em] text-slate-600">
        <Clock className="h-3 w-3" />
        Planned
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-sm bg-primary/10 px-2.5 py-1 font-ui text-[0.66rem] font-bold uppercase tracking-[0.1em] text-primary">
      <Clock className="h-3 w-3" />
      Ongoing
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="asi-panel group flex h-full flex-col p-5 md:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
          {categoryIcon(project.category)}
        </span>
        <StatusChip status={project.status} />
      </div>

      <h3 className="font-ui text-[1.05rem] font-bold leading-snug text-navy transition-colors group-hover:text-primary">
        {project.name}
      </h3>
      <p className="mt-1 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.13em] text-slate-500">
        {project.category} <span className="mx-1 text-slate-300">•</span> {project.year}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className={`asi-chip ${topicClass(project.topic)}`}>{project.topic}</span>
        {project.featured && (
          <span className="asi-chip !bg-accent/25 !text-navy">
            <Sparkles className="h-3 w-3" />
            Featured
          </span>
        )}
      </div>

      <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-slate-600">
        {project.description}
      </p>

      <div className="mt-4 border-t border-[#efe9dd] pt-3 text-[0.82rem] text-slate-600">
        <span className="font-ui font-bold text-navy">Distribution: </span>
        {project.distribution}
      </div>
    </article>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState<Event[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState<"all" | "past" | "ongoing" | "future">("all");

  useEffect(() => {
    fetchProjects();
    fetchEvents();
  }, []);

  const fetchProjects = async () => {
    try {
      const apiUrl = buildApiUrl("/api/projects");
      const response = await fetch(apiUrl);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`HTTP error! status: ${response.status}`, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setProjects(data);
      } else {
        setProjects([]);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const apiUrl = buildApiUrl("/api/events?limit=6");
      const response = await fetch(apiUrl, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching events:", error);
      setEvents([]);
    } finally {
      setEventsLoading(false);
    }
  };

  // Filter projects by date
  const getFilteredProjects = () => {
    let filtered = [...projects];

    if (dateFilter === "past") {
      filtered = filtered.filter((p) => {
        if (p.status === "completed") return true;
        if (p.endDate) {
          return new Date(p.endDate) < new Date();
        }
        return false;
      });
    } else if (dateFilter === "ongoing") {
      filtered = filtered.filter((p) => {
        if (p.status === "ongoing") return true;
        if (p.startDate && p.endDate) {
          const today = new Date();
          const start = new Date(p.startDate);
          const end = new Date(p.endDate);
          return today >= start && today <= end;
        }
        if (p.startDate) {
          return new Date(p.startDate) <= new Date();
        }
        return false;
      });
    } else if (dateFilter === "future") {
      filtered = filtered.filter((p) => {
        if (p.status === "planned") return true;
        if (p.startDate) {
          return new Date(p.startDate) > new Date();
        }
        return false;
      });
    }

    return filtered;
  };

  const filteredProjects = getFilteredProjects();
  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const ongoingProjects = filteredProjects.filter((p) => p.status === "ongoing");
  const completedProjects = filteredProjects.filter((p) => p.status === "completed");
  const uniqueCategories = new Set(projects.map((p) => p.category)).size;

  const stats = [
    { label: "Total Projects", value: projects.length, icon: Award },
    { label: "Ongoing", value: ongoingProjects.length, icon: Clock },
    { label: "Completed", value: completedProjects.length, icon: CheckCircle2 },
    { label: "Categories", value: uniqueCategories, icon: TrendingUp },
  ];

  const submissionSteps = [
    {
      title: "Submit Proposal",
      text: "Any SYPE member can submit a project proposal",
    },
    {
      title: "Committee Review",
      text: "Committee approves and discusses the proposed project",
    },
    {
      title: "Member Enrollment",
      text: "Members volunteer for projects that match their interests",
    },
    {
      title: "Production",
      text: "Selected team produces the project with excellence",
    },
    {
      title: "Review & Feedback",
      text: "Committee reviews completed project (6 hours) and members provide feedback (12 hours)",
    },
    {
      title: "Distribution",
      text: "Share across WhatsApp groups, Facebook, YouTube, websites, and all available channels",
    },
  ];

  const renderGrid = (list: Project[]) =>
    list.length === 0 ? (
      <div className="rounded-sm border border-dashed border-[#ddd8cf] bg-[#fbfaf8] px-6 py-12 text-center text-sm text-slate-600">
        No projects match this selection.
      </div>
    ) : (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {list.map((project, idx) => (
          <Reveal
            key={`${project.name}-${idx}`}
            direction="up"
            delay={Math.min(idx, 5) * 0.05}
            className="h-full"
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    );

  const tabListClass =
    "grid h-auto w-full grid-cols-2 gap-1 rounded-sm border border-[#e7e0d4] bg-[#f7f3ea] p-1.5 sm:grid-cols-5";
  const tabTriggerClass =
    "rounded-sm py-2 font-ui text-[0.76rem] font-bold tracking-wide text-slate-600 data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm";

  return (
    <Layout>
      <PageHero
        title="Evangelical Projects"
        description="Discover our diverse evangelical initiatives producing impactful content to spread the Gospel."
      />

      {/* Statistics — white stat band */}
      {!loading && (
        <section className="border-b border-[#e7e0d4] bg-white py-10">
          <div className="asi-shell">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <Reveal key={stat.label} direction="up" delay={idx * 0.06}>
                    <div className="flex items-center gap-4 rounded-sm border border-[#ece6db] bg-[#fbfaf8] p-4 md:p-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <IconComponent className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <p className="asi-display text-2xl leading-none text-navy md:text-3xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 font-ui text-[0.7rem] font-bold uppercase tracking-[0.13em] text-slate-500">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {loading && <LoadingState message="Loading projects..." icon={Target} />}

      {/* Recent Events — mist strip */}
      <StripSection label="Events" tone="mist">
        <SectionIntro
          title="Our Recent Events"
          description="Join us in upcoming programs and ministry activities"
        />

        <div className="mt-9">
          {eventsLoading ? (
            <LoadingState message="Loading events..." icon={Calendar} />
          ) : events.length === 0 ? (
            <div className="rounded-sm border border-dashed border-[#c9d7e2] bg-white/70 px-6 py-12 text-center text-sm text-slate-600">
              No upcoming events yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event, i) => (
                <Reveal key={event.id} direction="up" delay={Math.min(i, 5) * 0.06} className="h-full">
                  <Link to={`/events/${event.id}`} className="group block h-full">
                    <article className="asi-panel flex h-full flex-col p-5">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="asi-chip">{event.category}</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-navy">
                          <Calendar className="h-4 w-4" />
                        </span>
                      </div>
                      <h3 className="line-clamp-2 font-ui text-[1.02rem] font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                        {event.title}
                      </h3>
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.76rem] text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-primary" />
                          {new Date(event.date).toLocaleDateString()}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span>{event.time}</span>
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[0.76rem] text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        {event.location}
                      </p>
                      <p className="mt-3 line-clamp-3 flex-1 text-[0.88rem] leading-relaxed text-slate-600">
                        {event.description}
                      </p>
                      <span className="asi-link-arrow pt-4">
                        Read More
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </article>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </StripSection>

      {/* Featured Projects — parchment strip */}
      {featuredProjects.length > 0 && (
        <StripSection label="Featured" tone="parchment">
          <SectionIntro
            title="Featured Projects"
            description="Highlighted initiatives making significant impact in evangelism"
          />
          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={idx} direction="up" delay={Math.min(idx, 5) * 0.06} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </StripSection>
      )}

      {loading && <LoadingState message="Loading all projects..." icon={Target} />}

      {!loading && projects.length === 0 && (
        <StripSection label="Projects" tone="white">
          <div className="rounded-sm border border-dashed border-border bg-[#fbfaf8] px-6 py-14 text-center">
            <Target className="mx-auto mb-4 h-14 w-14 text-primary/35" strokeWidth={1.4} />
            <p className="text-sm text-slate-600">No projects available yet.</p>
          </div>
        </StripSection>
      )}

      {/* All Projects with Tabs — white strip */}
      <StripSection label="All Projects" tone="white">
        <SectionIntro
          title="All Projects"
          description="Browse all our evangelical initiatives by status or category"
        />

        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Filter className="h-4 w-4 text-primary" />
              <span>Filter by date:</span>
            </div>
            <Tabs
              value={dateFilter}
              onValueChange={(value) =>
                setDateFilter(value as "all" | "past" | "ongoing" | "future")
              }
              className="w-auto"
            >
              <TabsList className="grid h-auto grid-cols-4 rounded-sm border border-[#e7e0d4] bg-[#f7f3ea] p-1">
                <TabsTrigger
                  value="all"
                  className="rounded-sm px-4 py-1.5 font-ui text-[0.76rem] font-semibold text-slate-600 data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm"
                >
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="past"
                  className="rounded-sm px-4 py-1.5 font-ui text-[0.76rem] font-semibold text-slate-600 data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm"
                >
                  Past
                </TabsTrigger>
                <TabsTrigger
                  value="ongoing"
                  className="rounded-sm px-4 py-1.5 font-ui text-[0.76rem] font-semibold text-slate-600 data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm"
                >
                  Ongoing
                </TabsTrigger>
                <TabsTrigger
                  value="future"
                  className="rounded-sm px-4 py-1.5 font-ui text-[0.76rem] font-semibold text-slate-600 data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm"
                >
                  Future
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className={tabListClass}>
              <TabsTrigger value="all" className={tabTriggerClass}>
                All Projects
              </TabsTrigger>
              <TabsTrigger value="ongoing" className={tabTriggerClass}>
                Ongoing
              </TabsTrigger>
              <TabsTrigger value="completed" className={tabTriggerClass}>
                Completed
              </TabsTrigger>
              <TabsTrigger value="documentary" className={tabTriggerClass}>
                Documentary
              </TabsTrigger>
              <TabsTrigger value="posters" className={tabTriggerClass}>
                Posters
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-7">
              {renderGrid(filteredProjects)}
            </TabsContent>
            <TabsContent value="ongoing" className="mt-7">
              {renderGrid(filteredProjects.filter((p) => p.status === "ongoing"))}
            </TabsContent>
            <TabsContent value="completed" className="mt-7">
              {renderGrid(filteredProjects.filter((p) => p.status === "completed"))}
            </TabsContent>
            <TabsContent value="documentary" className="mt-7">
              {renderGrid(filteredProjects.filter((p) => p.category === "Documentary"))}
            </TabsContent>
            <TabsContent value="posters" className="mt-7">
              {renderGrid(filteredProjects.filter((p) => p.category === "Posters"))}
            </TabsContent>
          </Tabs>
        </div>
      </StripSection>

      {/* Project Submission Process — sage strip, numbered step grid */}
      <StripSection label="Process" tone="sage">
        <SectionIntro
          title="Project Submission Process"
          description="From a simple idea to a published evangelical project—six clear steps led by our committee and members."
        />

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {submissionSteps.map((step, i) => (
            <Reveal key={step.title} direction="up" delay={Math.min(i, 5) * 0.06} className="h-full">
              <div className="asi-panel flex h-full gap-4 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-ui text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-ui text-[0.98rem] font-bold text-navy">{step.title}</h3>
                  <p className="mt-1 text-[0.86rem] leading-relaxed text-slate-600">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </StripSection>

      {/* Impact CTA */}
      <section className="relative scroll-mt-20 overflow-hidden bg-[#172b45] py-16 md:py-20">
        <div className="asi-dots pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-sky/15 blur-3xl" />
        <div className="asi-shell relative">
          <Reveal direction="up" className="mx-auto max-w-2xl text-center">
            <h2 className="asi-display text-3xl !text-white md:text-[2.5rem]">Making an Impact</h2>
            <p className="asi-body mx-auto mt-4 max-w-xl text-base !text-white/85 md:text-lg">
              Diverse projects, one mission — reaching thousands with the Gospel message.
            </p>
          </Reveal>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Reaching Thousands",
                text: "Documentaries, posters, and articles carry the Gospel across digital and traditional platforms.",
              },
              {
                icon: TrendingUp,
                title: "Designed for Impact",
                text: "Every project is carefully planned, professionally executed, and strategically distributed.",
              },
              {
                icon: Users,
                title: "Powered by Members",
                text: "Every SYPE member contributes their talents and professions to bring Christ to more people.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} direction="up" delay={i * 0.08} className="h-full">
                  <div className="flex h-full flex-col items-start rounded-sm border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent/20 text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="asi-display text-xl !text-white">{item.title}</h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-white/75">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal direction="up" delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link to="/membership" className="asi-gold-btn">
                Join Our Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="asi-outline-btn">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
