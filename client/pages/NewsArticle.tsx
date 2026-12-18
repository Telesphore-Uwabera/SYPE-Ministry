import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { StripSection } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { buildApiUrl } from "@/lib/apiConfig";
import { NewsArticle } from "@/types/admin";
import { Calendar, ArrowLeft, Newspaper, User, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { LoadingState } from "@/components/ui/LoadingState";

export default function NewsArticlePage() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        if (!id) return;
        const res = await fetch(buildApiUrl(`/api/news/${id}`), { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setArticle(data);
      } catch (e) {
        console.error("Failed to fetch news article:", e);
        setArticle(null);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  return (
    <Layout>
      {article && (
        <SEO
          title={article.title}
          description={article.excerpt || article.body?.substring(0, 160)}
          image={article.image}
          type="article"
          schema={{
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: article.title,
            image: article.image ? [article.image] : [],
            datePublished: article.publishDate,
            author: [
              {
                "@type": "Person",
                name: article.author || "SYPE Ministry",
              },
            ],
          }}
        />
      )}

      {/* Article header band */}
      <section className="relative overflow-hidden bg-[#172b45] py-12 md:py-16">
        <div className="asi-dots pointer-events-none absolute inset-0 opacity-55" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky/15 blur-3xl" />
        <div className="asi-shell relative max-w-4xl">
          <Link
            to="/news"
            className="mb-6 inline-flex items-center gap-2 font-ui text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to News
          </Link>

          {loading ? (
            <div className="rounded-sm bg-white/10 px-6 py-10">
              <LoadingState message="Loading article..." icon={Newspaper} />
            </div>
          ) : !article ? (
            <div className="rounded-sm border border-white/15 bg-white/10 px-6 py-10 text-white/85">
              Article not found.
            </div>
          ) : (
            <Reveal direction="up">
              {article.category && (
                <span className="mb-3 inline-flex rounded-sm bg-accent px-2.5 py-1 font-ui text-[0.65rem] font-bold uppercase tracking-[0.14em] text-navy">
                  {article.category}
                </span>
              )}
              <h1 className="asi-display text-3xl !text-white drop-shadow-[0_2px_10px_rgba(23,43,69,0.5)] md:text-[2.6rem] md:leading-tight">
                {article.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.82rem] text-white/80">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  {new Date(article.publishDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                {article.author && (
                  <span className="inline-flex items-center gap-2">
                    <User className="h-4 w-4 text-accent" />
                    {article.author}
                  </span>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Article body */}
      <StripSection label="News" tone="white">
        <div className="mx-auto max-w-4xl">
          {!loading && article && (
            <article className="overflow-hidden rounded-sm border border-[#e7e0d4] bg-white">
              {article.image && (
                <div className="border-b border-[#e7e0d4]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="max-h-[440px] w-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 md:p-10">
                {article.excerpt && (
                  <p className="mb-7 border-l-4 border-accent bg-[#f7f3ea] px-5 py-4 text-[1.02rem] font-medium leading-relaxed text-navy">
                    {article.excerpt}
                  </p>
                )}
                {article.body && (
                  <div className="asi-prose max-w-none">
                    <p className="whitespace-pre-wrap">{article.body}</p>
                  </div>
                )}

                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#efe9dd] pt-6">
                  <Link
                    to="/news"
                    className="asi-outline-light-btn !py-2.5 !text-[0.72rem]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    All News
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
            <div className="rounded-sm border border-dashed border-border bg-[#fbfaf8] px-6 py-16">
              <LoadingState message="Loading article..." icon={Newspaper} />
            </div>
          )}

          {!loading && !article && (
            <div className="rounded-sm border border-dashed border-[#ddd8cf] bg-[#fbfaf8] px-6 py-16 text-center">
              <Newspaper className="mx-auto mb-4 h-14 w-14 text-primary/35" strokeWidth={1.4} />
              <p className="text-sm text-slate-600">Article not found.</p>
              <Link
                to="/news"
                className="asi-outline-light-btn mt-6 !py-2.5 !text-[0.72rem]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to News
              </Link>
            </div>
          )}
        </div>
      </StripSection>
    </Layout>
  );
}
