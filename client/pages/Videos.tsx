import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro, CtaBand } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import { Play, Calendar, ExternalLink, Youtube } from "lucide-react";
import { buildApiUrl } from "@/lib/apiConfig";
import { LoadingState } from "@/components/ui/LoadingState";

interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  description: string;
  videoId: string;
}

export default function Videos() {
  const [latestVideos, setLatestVideos] = useState<YouTubeVideo[]>([]);
  const [latestVideosLoading, setLatestVideosLoading] = useState(true);

  useEffect(() => {
    fetch(buildApiUrl("/api/youtube/latest?limit=6"))
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setLatestVideos(data);
        }
        setLatestVideosLoading(false);
      })
      .catch(() => {
        setLatestVideosLoading(false);
      });
  }, []);

  return (
    <Layout>
      <PageHero
        title="Videos & Multimedia"
        description="Explore our collection of sermons, evangelism videos, testimonies, and multimedia resources that inspire and equip believers."
      >
        <a
          href="https://www.youtube.com/@sypeministry5276"
          target="_blank"
          rel="noopener noreferrer"
          className="asi-gold-btn"
        >
          <Youtube className="h-5 w-5" />
          Subscribe on YouTube
        </a>
      </PageHero>

      <StripSection id="latest-videos" label="Media" tone="mist">
        <SectionIntro
          title="Latest Videos"
          description="Watch our most recent uploads from our YouTube channel"
        />

        <div className="mt-10">
          {latestVideosLoading ? (
            <LoadingState message="Loading videos..." icon={Play} />
          ) : latestVideos.length === 0 ? (
            <div className="rounded-sm border border-dashed border-[#c9d7e2] bg-white/70 px-6 py-16 text-center">
              <Play className="mx-auto mb-4 h-16 w-16 text-primary/35" strokeWidth={1.4} />
              <p className="mb-6 text-sm text-slate-600">No videos available yet.</p>
              <a
                href="https://www.youtube.com/@sypeministry5276"
                target="_blank"
                rel="noopener noreferrer"
                className="asi-outline-light-btn"
              >
                <Youtube className="h-4 w-4" />
                Visit Our YouTube Channel
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latestVideos.map((video, i) => (
                <Reveal key={video.id || video.videoId} direction="up" delay={Math.min(i, 5) * 0.06} className="h-full">
                  <a
                    href={`https://www.youtube.com/watch?v=${video.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    <article className="asi-panel flex h-full flex-col overflow-hidden">
                      <div className="relative aspect-video w-full overflow-hidden bg-navy">
                        <img
                          src={video.thumbnail || `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                          alt={video.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-navy/15 transition-colors duration-300 group-hover:bg-navy/35">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-navy">
                            <Play className="ml-0.5 h-6 w-6 fill-current" />
                          </span>
                        </div>
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-sm bg-navy/80 px-2 py-1 font-ui text-[0.62rem] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                          <Youtube className="h-3 w-3" />
                          YouTube
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="line-clamp-2 font-ui text-[1.05rem] font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                          {video.title}
                        </h3>
                        <p className="mt-1.5 flex items-center gap-1.5 text-[0.74rem] text-slate-600">
                          <Calendar className="h-3.5 w-3.5 text-primary" />
                          {new Date(video.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                        <p className="mt-2 line-clamp-3 text-[0.9rem] leading-relaxed text-slate-600">
                          {video.description}
                        </p>
                        <span className="asi-link-arrow mt-auto pt-4">
                          Watch on YouTube
                          <ExternalLink className="h-4 w-4" />
                        </span>
                      </div>
                    </article>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </StripSection>

      {!latestVideosLoading && latestVideos.length > 0 && (
        <CtaBand
          title="Follow Our YouTube Channel"
          description="Follow our YouTube channel and social media for the latest videos and multimedia content"
        >
          <a
            href="https://www.youtube.com/@sypeministry5276"
            target="_blank"
            rel="noopener noreferrer"
            className="asi-gold-btn"
          >
            <Youtube className="h-4 w-4" />
            Visit Our YouTube Channel
            <ExternalLink className="h-4 w-4" />
          </a>
        </CtaBand>
      )}
    </Layout>
  );
}
