import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { Calendar, Newspaper, ArrowLeft, ArrowRight, Search, Tag } from "lucide-react";
import { useState, useEffect } from "react";
import { NewsArticle } from "@/types/admin";
import { buildApiUrl } from "@/lib/apiConfig";
import { LoadingState } from "@/components/ui/LoadingState";

export default function News() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const apiUrl = buildApiUrl("/api/news");
        const res = await fetch(apiUrl);

        if (!res.ok) {
          const errorText = await res.text();
          console.error(`HTTP error! status: ${res.status}`, errorText);
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        if (Array.isArray(data)) {
          const sortedNews = data.sort(
            (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
          );
          setNews(sortedNews);
        } else {
          setNews([]);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching news:", error);
        setLoading(false);
        setNews([]);
      }
    };

    fetchNews();
  }, []);

  const filteredNews = news.filter((article) => {
    const query = searchQuery.toLowerCase();
    return (
      article.title.toLowerCase().includes(query) ||
      article.excerpt?.toLowerCase().includes(query) ||
      article.body?.toLowerCase().includes(query) ||
      article.author?.toLowerCase().includes(query) ||
      article.category?.toLowerCase().includes(query) ||
      article.tags?.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  return (
    <Layout>
      <PageHero
        title="Latest News"
        description="Stay informed with ministry updates, announcements, event reports, and inspiring stories from our field missions."
      />

      <StripSection id="news-list" label="Newsroom" tone="white">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            title="News & Updates"
          />

          {/* Search */}
          <Reveal direction="up" delay={0.1} className="w-full md:max-w-sm">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                aria-label="Search news articles"
                placeholder="Search news articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-11 w-full rounded-sm border border-[#ddd8cf] bg-[#fbfaf8] pl-10 pr-3.5 text-sm text-navy outline-none transition-colors placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
            {searchQuery && (
              <p className="mt-2 text-xs text-slate-600">
                Found {filteredNews.length} article{filteredNews.length !== 1 ? "s" : ""}
              </p>
            )}
          </Reveal>
        </div>

        <div className="mt-10">
          {loading ? (
            <LoadingState message="Loading news..." icon={Newspaper} />
          ) : filteredNews.length === 0 ? (
            <div className="rounded-sm border border-dashed border-border bg-[#fbfaf8] px-6 py-16 text-center">
              <Newspaper className="mx-auto mb-5 h-16 w-16 text-primary/35" strokeWidth={1.4} />
              <h3 className="asi-display text-2xl">
                {searchQuery ? "No articles found" : "No news articles yet"}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                {searchQuery
                  ? "Try adjusting your search terms."
                  : "News articles will appear here once they are published."}
              </p>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="asi-outline-light-btn mt-6 !py-2.5 !text-[0.72rem]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredNews.map((article, i) => (
                <Reveal key={article.id} direction="up" delay={Math.min(i, 5) * 0.06} className="h-full">
                  <Link to={`/news/${article.id}`} className="group block h-full">
                    <article className="asi-panel flex h-full flex-col overflow-hidden">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                        {article.image ? (
                          <img
                            src={article.image}
                            alt={article.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className="asi-dots flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2e4a67] via-[#405d82] to-[#5b7e99]">
                            <Newspaper className="h-14 w-14 text-white/75" strokeWidth={1.4} />
                          </div>
                        )}
                        {article.featured && (
                          <span className="absolute left-3 top-3 rounded-sm bg-accent px-2.5 py-1 font-ui text-[0.62rem] font-bold uppercase tracking-[0.12em] text-navy shadow-sm">
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] font-medium text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(article.publishDate).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                          {article.author && (
                            <>
                              <span className="text-slate-400">•</span>
                              <span>{article.author}</span>
                            </>
                          )}
                        </div>

                        <h3 className="line-clamp-2 font-ui text-lg font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                          {article.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                          {article.excerpt || article.body?.substring(0, 150) + "..."}
                        </p>

                        {(article.category || (article.tags && article.tags.length > 0)) && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {article.category && <span className="asi-chip">{article.category}</span>}
                            {article.tags?.slice(0, 3).map((tag, idx) => (
                              <span key={idx} className="asi-chip !bg-[#f1efe9] !text-slate-600">
                                <Tag className="h-2.5 w-2.5" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <span className="asi-link-arrow mt-auto pt-4">
                          Read More
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </article>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </StripSection>
    </Layout>
  );
}
