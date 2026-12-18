import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro, CtaBand } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { Clock, Users, BookOpen, Heart, Calendar, ArrowRight, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Devotion } from "@/types/admin";
import { buildApiUrl } from "@/lib/apiConfig";
import { LoadingState } from "@/components/ui/LoadingState";

export default function Devotions() {
  const [devotions, setDevotions] = useState<Devotion[]>([]);
  const [devotionsLoading, setDevotionsLoading] = useState(true);

  useEffect(() => {
    const fetchDevotions = async () => {
      try {
        const apiUrl = buildApiUrl("/api/devotions");
        const res = await fetch(apiUrl);

        if (!res.ok) {
          const errorText = await res.text();
          console.error(`HTTP error! status: ${res.status}`, errorText);
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        if (Array.isArray(data)) {
          const sortedDevotions = data.sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          );
          setDevotions(sortedDevotions);
        } else {
          setDevotions([]);
        }
        setDevotionsLoading(false);
      } catch (error) {
        console.error("Error fetching devotions:", error);
        setDevotionsLoading(false);
        setDevotions([]);
      }
    };

    fetchDevotions();
  }, []);

  const schedule = [
    { icon: Clock, label: "Time", value: "Every day: 6:00 AM – 7:00 AM" },
    { icon: Users, label: "Platform", value: "WhatsApp Community Group" },
    { icon: BookOpen, label: "Duration", value: "1 hour of focused prayer" },
    { icon: Heart, label: "Leadership", value: "Rotating member leaders (daily)" },
  ];

  const format = [
    {
      title: "1. Opening Prayer",
      description: "Start with an opening prayer, asking for God's guidance",
    },
    {
      title: "2. Scripture Meditation",
      description: "Reflect on Jesus' evangelism methods and biblical principles",
    },
    {
      title: "3. Ellen G. White Insight",
      description: "Discuss quotes and teachings from \"Evangelism (Ivugabutumwa)\"",
    },
    {
      title: "4. Group Discussion",
      description: "Share insights and how the principles apply to evangelism",
    },
    {
      title: "5. Prayer Requests",
      description: "Share and pray for personal and ministry prayer requests",
    },
    {
      title: "6. Closing Prayer",
      description: "End with unified prayer for the week ahead",
    },
  ];

  const themes = [
    {
      icon: CompassIcon,
      title: "Jesus' Methods",
      description:
        "Understanding and applying the compassionate, personal approach Jesus used in reaching hearts and spreading the Gospel",
    },
    {
      icon: BookOpen,
      title: "Biblical Foundation",
      description:
        "Grounding our evangelism in Scripture, drawing from the Great Commission and apostolic witness",
    },
    {
      icon: Heart,
      title: "Ellen G. White Insights",
      description:
        "Learning from \"Evangelism (Ivugabutumwa)\" and other inspired writings on sharing faith effectively",
    },
  ];

  return (
    <Layout>
      <PageHero
        title="Daily Devotion Program"
        description="Join us every day for prayer and spiritual reflection guided by Jesus' methods and Ellen G. White's teachings on Evangelism."
      >
        <a
          href="https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN"
          target="_blank"
          rel="noopener noreferrer"
          className="asi-sage-btn"
        >
          <MessageCircle className="h-4 w-4" />
          Join WhatsApp Community
        </a>
      </PageHero>

      {/* Program details — sage strip */}
      <StripSection id="program" label="Schedule" tone="sage">
        <SectionIntro
          title="Program Details"
        />

        <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Schedule — navy card */}
          <Reveal direction="right" className="lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-sm bg-[#172b45] p-7 text-white md:p-8">
              <div className="asi-dots pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <div className="mb-7 flex items-center gap-2.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-accent">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <h2 className="asi-display text-2xl !text-white">Program Schedule</h2>
                </div>

                <div className="space-y-6">
                  {schedule.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-4">
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.7} />
                        <div>
                          <p className="font-ui text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/65">
                            {item.label}
                          </p>
                          <p className="mt-1 text-[0.95rem] font-medium text-white/90">{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Program Format — white card */}
          <Reveal direction="left" delay={0.08} className="lg:col-span-7">
            <div className="h-full rounded-sm border border-[#dde5e0] bg-white p-7 md:p-8">
              <div className="mb-6 flex items-center gap-2.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Heart className="h-5 w-5" />
                </span>
                <h2 className="asi-display text-2xl text-navy">Program Format</h2>
              </div>

              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {format.map((step) => (
                  <div key={step.title} className="border-l-2 border-[#e7e0d4] pl-4">
                    <h3 className="font-ui text-[0.95rem] font-bold text-navy">{step.title}</h3>
                    <p className="mt-1 text-[0.86rem] leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </StripSection>

      {/* Daily Devotions — white strip grid */}
      <StripSection id="daily-devotions" label="Devotions" tone="white">
        <SectionIntro
          title="Daily Devotions"
          description="Browse through our daily devotions. Each devotion contains spiritual messages and inspiration for your daily walk with God."
        />

        <div className="mt-10">
          {devotionsLoading ? (
            <LoadingState message="Loading devotions..." icon={BookOpen} />
          ) : devotions.length === 0 ? (
            <div className="rounded-sm border border-dashed border-border bg-[#fbfaf8] px-6 py-16 text-center">
              <BookOpen className="mx-auto mb-4 h-16 w-16 text-primary/35" strokeWidth={1.4} />
              <p className="text-sm font-medium text-slate-600">No devotions available yet.</p>
              <p className="mt-1 text-xs text-slate-500">
                Devotions will be published by admin and displayed here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {devotions.map((devotion, i) => (
                <Reveal key={devotion.id} direction="up" delay={Math.min(i, 5) * 0.06} className="h-full">
                  <Link to={`/devotions/${devotion.id}`} className="group block h-full">
                    <article className="asi-panel flex h-full flex-col overflow-hidden">
                      <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-[#f1ece2] p-2">
                        {devotion.image ? (
                          <img
                            src={devotion.image}
                            alt={devotion.title}
                            className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className="asi-dots flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2e4a67] via-[#405d82] to-[#5b7e99]">
                            <BookOpen className="h-14 w-14 text-white/75" strokeWidth={1.4} />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="flex items-center gap-1.5 text-[0.74rem] text-slate-600">
                          <Calendar className="h-3.5 w-3.5 text-primary" />
                          {new Date(devotion.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                        <h3 className="mt-2 line-clamp-2 font-ui text-[1.05rem] font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                          {devotion.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-[0.9rem] leading-relaxed text-slate-600">
                          {devotion.excerpt}
                        </p>
                        {devotion.content && (
                          <span className="asi-link-arrow mt-auto pt-4">
                            Read More
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        )}
                      </div>
                    </article>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </StripSection>

      {/* Key Themes — ivory strip */}
      <StripSection id="themes" label="Themes" tone="ivory">
        <SectionIntro
          title="What We Explore"
          align="center"
        />

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {themes.map((theme, i) => {
            const Icon = theme.icon;
            return (
              <Reveal key={theme.title} direction="up" delay={i * 0.08} className="h-full">
                <div className="asi-panel group flex h-full flex-col p-6 md:p-7">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-navy">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="asi-display text-xl text-navy">{theme.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-slate-600">
                    {theme.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </StripSection>

      {/* Community — mist strip */}
      <StripSection id="community" label="Community" tone="mist">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionIntro
              title="A Community of Prayer"
            />
            <Reveal direction="up" delay={0.08}>
              <p className="mt-5 text-[1.02rem] leading-relaxed text-slate-600">
                The daily devotion program is more than just a meeting—it&apos;s a spiritual
                community where young professionals connect with each other, strengthen their faith,
                and grow together in their understanding of evangelism. Every member is invited to
                lead a session, ensuring everyone plays an active role in our spiritual growth.
              </p>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.15} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border-l-4 border-accent bg-white p-7 md:p-9">
              <BookOpen className="mb-4 h-8 w-8 text-accent" strokeWidth={1.5} />
              <p className="asi-display text-xl leading-relaxed text-navy md:text-[1.4rem]">
                &ldquo;And this gospel shall be preached in all the world for a witness unto all
                nations; and then shall the end come.&rdquo;
              </p>
              <p className="mt-4 font-ui text-sm font-bold uppercase tracking-[0.18em] text-primary">
                — Matthew 24:14
              </p>
            </div>
          </Reveal>
        </div>
      </StripSection>

      {/* CTA */}
      <CtaBand
        id="join"
        title="Join Us Today"
        description="Connect with other young SDA professionals in prayer and spiritual growth every day at 6:00 AM."
      >
        <a
          href="https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN"
          target="_blank"
          rel="noopener noreferrer"
          className="asi-sage-btn"
        >
          <MessageCircle className="h-4 w-4" />
          Join WhatsApp Community
        </a>
        <Link to="/contact" className="asi-outline-btn">
          Contact Us
        </Link>
      </CtaBand>
    </Layout>
  );
}

function CompassIcon(props: any) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={props.strokeWidth ?? 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}
