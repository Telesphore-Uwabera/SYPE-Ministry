import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { StripSection } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { buildApiUrl } from "@/lib/apiConfig";
import { Devotion } from "@/types/admin";
import { Calendar, ArrowLeft, BookOpen, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { LoadingState } from "@/components/ui/LoadingState";

export default function DevotionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [devotion, setDevotion] = useState<Devotion | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        if (!id) return;
        const res = await fetch(buildApiUrl(`/api/devotions/${id}`), { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setDevotion(data);
      } catch (e) {
        console.error("Failed to fetch devotion:", e);
        setDevotion(null);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  return (
    <Layout>
      {devotion && (
        <SEO
          title={devotion.title}
          description={devotion.excerpt || devotion.content?.substring(0, 160)}
          image={devotion.image}
          type="article"
          schema={{
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: devotion.title,
            image: devotion.image ? [devotion.image] : [],
            datePublished: devotion.date,
            author: [
              {
                "@type": "Person",
                name: "SYPE Ministry",
              },
            ],
          }}
        />
      )}

      {/* Devotion header band — calm sage-navy blend */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#172b45] via-[#2e4a67] to-[#3c5b56] py-12 md:py-16">
        <div className="asi-dots pointer-events-none absolute inset-0 opacity-50" />
        <div className="asi-shell relative max-w-4xl">
          <Link
            to="/devotions"
            className="mb-6 inline-flex items-center gap-2 font-ui text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Devotions
          </Link>

          {loading ? (
            <div className="rounded-sm bg-white/10 px-6 py-10">
              <LoadingState message="Loading devotion..." icon={BookOpen} />
            </div>
          ) : !devotion ? (
            <div className="rounded-sm border border-white/15 bg-white/10 px-6 py-10 text-white/85">
              Devotion not found.
            </div>
          ) : (
            <Reveal direction="up">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-sm bg-white/10 px-2.5 py-1 font-ui text-[0.65rem] font-bold uppercase tracking-[0.14em] text-accent">
                <BookOpen className="h-3.5 w-3.5" />
                Daily Devotion
              </span>
              <h1 className="asi-display text-3xl !text-white drop-shadow-[0_2px_10px_rgba(23,43,69,0.5)] md:text-[2.6rem] md:leading-tight">
                {devotion.title}
              </h1>
              <div className="mt-5 inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/10 px-3 py-1.5 text-[0.82rem] text-white/85">
                <Calendar className="h-4 w-4 text-accent" />
                {new Date(devotion.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Devotion body — parchment strip */}
      <StripSection label="Devotion" tone="parchment">
        <div className="mx-auto max-w-4xl">
          {!loading && devotion && (
            <article className="overflow-hidden rounded-sm border border-[#e7dfd0] bg-white">
              {devotion.image && (
                <div className="flex justify-center border-b border-[#e7dfd0] bg-[#f3eee3] px-4 py-6 md:px-8">
                  <img
                    src={devotion.image}
                    alt={devotion.title}
                    className="block h-auto max-h-[80vh] w-auto max-w-full rounded-sm object-contain shadow-[0_18px_40px_-22px_rgba(23,43,69,0.45)]"
                  />
                </div>
              )}
              <div className="p-6 md:p-10">
                {devotion.excerpt && (
                  <p className="mb-7 border-l-4 border-sage bg-[#eef2ef] px-5 py-4 text-[1.02rem] font-medium leading-relaxed text-navy">
                    {devotion.excerpt}
                  </p>
                )}
                {devotion.content && (
                  <div className="asi-prose max-w-none">
                    <p className="whitespace-pre-wrap">{devotion.content}</p>
                  </div>
                )}

                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#efe9dd] pt-6">
                  <Link
                    to="/devotions"
                    className="asi-outline-light-btn !py-2.5 !text-[0.72rem]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    All Devotions
                  </Link>
                  <Link to="/contact" className="asi-link-arrow !mt-0">
                    Contact Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {loading && (
            <div className="rounded-sm border border-dashed border-[#e0d8c8] bg-white/70 px-6 py-16">
              <LoadingState message="Loading devotion..." icon={BookOpen} />
            </div>
          )}

          {!loading && !devotion && (
            <div className="rounded-sm border border-dashed border-[#e0d8c8] bg-white/70 px-6 py-16 text-center">
              <BookOpen className="mx-auto mb-4 h-14 w-14 text-primary/35" strokeWidth={1.4} />
              <p className="text-sm text-slate-600">Devotion not found.</p>
              <Link
                to="/devotions"
                className="asi-outline-light-btn mt-6 !py-2.5 !text-[0.72rem]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Devotions
              </Link>
            </div>
          )}
        </div>
      </StripSection>
    </Layout>
  );
}
