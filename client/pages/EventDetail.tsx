import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { StripSection } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { buildApiUrl } from "@/lib/apiConfig";
import { Event } from "@/types/admin";
import { Calendar, ArrowLeft, Clock, MapPin, Tag, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { LoadingState } from "@/components/ui/LoadingState";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        if (!id) return;
        const res = await fetch(buildApiUrl(`/api/events/${id}`), { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setEvent(data);
      } catch (e) {
        console.error("Failed to fetch event:", e);
        setEvent(null);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  const details = event
    ? [
        {
          icon: Calendar,
          label: "Date",
          value: new Date(event.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
        },
        { icon: Clock, label: "Time", value: event.time },
        { icon: MapPin, label: "Location", value: event.location },
        { icon: Tag, label: "Category", value: event.category },
      ]
    : [];

  return (
    <Layout>
      {event && (
        <SEO
          title={event.title}
          description={event.description?.substring(0, 160)}
          type="article"
          schema={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: event.title,
            startDate: `${new Date(event.date).toISOString().split("T")[0]}T${event.time || "00:00"}:00`,
            location: {
              "@type": "Place",
              name: event.location,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kigali",
                addressCountry: "RW",
              },
            },
          }}
        />
      )}

      {/* Event header band */}
      <section className="relative overflow-hidden bg-[#172b45] py-12 md:py-16">
        <div className="asi-dots pointer-events-none absolute inset-0 opacity-55" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="asi-shell relative max-w-4xl">
          <Link
            to="/projects"
            className="mb-6 inline-flex items-center gap-2 font-ui text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>

          {loading ? (
            <div className="rounded-sm bg-white/10 px-6 py-10">
              <LoadingState message="Loading event details..." icon={Calendar} />
            </div>
          ) : !event ? (
            <div className="rounded-sm border border-white/15 bg-white/10 px-6 py-10 text-white/85">
              Event not found.
            </div>
          ) : (
            <Reveal direction="up">
              {event.category && (
                <span className="mb-3 inline-flex rounded-sm bg-accent px-2.5 py-1 font-ui text-[0.65rem] font-bold uppercase tracking-[0.14em] text-navy">
                  {event.category}
                </span>
              )}
              <h1 className="asi-display text-3xl !text-white drop-shadow-[0_2px_10px_rgba(23,43,69,0.5)] md:text-[2.6rem] md:leading-tight">
                {event.title}
              </h1>
            </Reveal>
          )}
        </div>
      </section>

      {/* Event details — mist strip */}
      <StripSection label="Event" tone="mist">
        <div className="mx-auto max-w-4xl">
          {!loading && event && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {details.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.label} direction="up" delay={i * 0.06} className="h-full">
                      <div className="asi-panel flex h-full flex-col p-5">
                        <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.7} />
                        </span>
                        <p className="font-ui text-[0.66rem] font-bold uppercase tracking-[0.18em] text-primary">
                          {item.label}
                        </p>
                        <p className="mt-1 font-ui text-[0.95rem] font-bold leading-snug text-navy">
                          {item.value}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal direction="up" delay={0.12}>
                <article className="relative mt-7 overflow-hidden rounded-sm border border-[#dbe3e8] bg-white p-6 md:p-9">
                  <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-accent via-secondary to-primary" />
                  <h2 className="asi-display text-xl text-navy md:text-2xl">About This Event</h2>
                  <div className="asi-prose mt-4 max-w-none">
                    <p className="whitespace-pre-wrap">{event.description}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e7edf1] pt-6">
                    <Link to="/projects" className="asi-outline-light-btn !py-2.5 !text-[0.72rem]">
                      <ArrowLeft className="h-4 w-4" />
                      All Events &amp; Projects
                    </Link>
                    <Link to="/contact" className="asi-link-arrow !mt-0">
                      Contact Us
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </>
          )}

          {loading && (
            <div className="rounded-sm border border-dashed border-[#c9d7e2] bg-white/70 px-6 py-16">
              <LoadingState message="Loading event details..." icon={Calendar} />
            </div>
          )}

          {!loading && !event && (
            <div className="rounded-sm border border-dashed border-[#c9d7e2] bg-white/70 px-6 py-16 text-center">
              <Calendar className="mx-auto mb-4 h-14 w-14 text-primary/35" strokeWidth={1.4} />
              <p className="text-sm text-slate-600">Event not found.</p>
              <Link
                to="/projects"
                className="asi-outline-light-btn mt-6 !py-2.5 !text-[0.72rem]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Projects
              </Link>
            </div>
          )}
        </div>
      </StripSection>
    </Layout>
  );
}
