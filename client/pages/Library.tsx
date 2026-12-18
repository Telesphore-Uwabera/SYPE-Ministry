import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { StripSection, SectionIntro } from "@/components/AsiSection";
import Reveal from "@/components/Reveal";
import {
  BookOpen,
  Download,
  Calendar,
  User,
  Search as SearchIcon,
  Filter as FilterIcon,
  Minus,
  Plus,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Book } from "@/types/admin";
import { buildApiUrl } from "@/lib/apiConfig";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import pdfWorkerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { LoadingState } from "@/components/ui/LoadingState";

// Ensure the worker is bundled by Vite and served as a real JS asset (not SPA fallback HTML)
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

const BOOK_CATEGORIES: Book["category"][] = [
  "Bible",
  "Ellen G. White Books",
  "Health",
  "Genzura",
  "Inyandiko",
  "Integuza",
  "Others",
];

export default function Library() {
  const [activeCategory, setActiveCategory] = useState<Book["category"] | "All">("All");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<"all" | "past" | "ongoing" | "future">("all");
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerBook, setReaderBook] = useState<Book | null>(null);
  const [pdfNumPages, setPdfNumPages] = useState<number>(0);
  const [pdfScale, setPdfScale] = useState<number>(1.0);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [pdfRequestKey, setPdfRequestKey] = useState(0);
  const [pdfContainerWidth, setPdfContainerWidth] = useState<number>(0);
  const [pagesToRender, setPagesToRender] = useState<number>(3);
  const lastIsMobileRef = useRef<boolean | null>(null);
  const navigate = useNavigate();
  const { id: bookId } = useParams();
  const pdfContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const apiUrl = buildApiUrl("/api/books");
        const res = await fetch(apiUrl);

        if (!res.ok) {
          const errorText = await res.text();
          console.error(`HTTP error! status: ${res.status}`, errorText);
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        if (Array.isArray(data)) {
          setBooks(data);
        } else {
          setBooks([]);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching books:", error);
        setLoading(false);
        setBooks([]);
      }
    };

    fetchBooks();
  }, []);

  // Filter books by category, search query, and date
  const getFilteredBooks = () => {
    let filtered = [...books];

    if (dateFilter === "past") {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      filtered = filtered.filter((book) => {
        const bookDate = book.publishDate
          ? new Date(book.publishDate)
          : book.uploadDate
          ? new Date(book.uploadDate)
          : null;
        return bookDate && bookDate < thirtyDaysAgo;
      });
    } else if (dateFilter === "ongoing") {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      filtered = filtered.filter((book) => {
        const bookDate = book.publishDate
          ? new Date(book.publishDate)
          : book.uploadDate
          ? new Date(book.uploadDate)
          : null;
        return bookDate && bookDate >= thirtyDaysAgo;
      });
    } else if (dateFilter === "future") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      filtered = filtered.filter((book) => {
        const bookDate = book.publishDate ? new Date(book.publishDate) : null;
        return bookDate && new Date(bookDate).setHours(0, 0, 0, 0) > today.getTime();
      });
    }

    return filtered.filter((book) => {
      const matchesCategory = activeCategory === "All" || book.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const filteredBooks = getFilteredBooks();

  const openReader = (book: Book) => {
    if (!book.fileUrl) return;
    setReaderBook(book);
    setPdfNumPages(0);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    lastIsMobileRef.current = isMobile;
    setPdfScale(isMobile ? 0.7 : 1.0);
    setPdfError(null);
    setPdfRequestKey((prev) => prev + 1);
    setPagesToRender(3);
    setReaderOpen(true);
    navigate(`/library/${book.id}`);
  };

  useEffect(() => {
    if (!bookId || loading) return;
    const match = books.find((book) => book.id === bookId);
    if (match) {
      openReader(match);
      return;
    }
    navigate("/library", { replace: true });
  }, [bookId, books, loading, navigate]);

  const pdfUrl = useMemo(() => {
    if (!readerBook) return "";
    return buildApiUrl(`/api/books/${readerBook.id}/view?ts=${pdfRequestKey}`);
  }, [readerBook, pdfRequestKey]);

  const truncateWords = (text: string, maxWords: number) => {
    const words = text.trim().split(/\s+/);
    if (words.length <= maxWords) return text;
    return `${words.slice(0, maxWords).join(" ")}...`;
  };

  useEffect(() => {
    if (!readerOpen) return;
    const updateWidth = () => {
      if (pdfContainerRef.current) {
        setPdfContainerWidth(pdfContainerRef.current.clientWidth);
      }
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      if (lastIsMobileRef.current === null || lastIsMobileRef.current !== isMobile) {
        setPdfScale(isMobile ? 0.7 : 1.0);
        lastIsMobileRef.current = isMobile;
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [readerOpen]);

  useEffect(() => {
    const container = pdfContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (!pdfNumPages) return;
      const nearBottom =
        container.scrollTop + container.clientHeight >= container.scrollHeight - 200;
      if (nearBottom) {
        setPagesToRender((prev) => Math.min(pdfNumPages, prev + 3));
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [pdfNumPages]);

  const pillBase =
    "inline-flex items-center gap-1.5 rounded-sm border px-3 py-2 font-ui text-[0.75rem] font-semibold transition-all duration-200";
  const pillActive = "border-navy bg-navy text-white shadow-sm";
  const pillIdle =
    "border-[#e0dbd2] bg-[#fbfaf8] text-slate-600 hover:border-primary/45 hover:text-primary";

  const renderBooks = () => {
    if (loading) {
      return <LoadingState message="Loading books..." icon={BookOpen} />;
    }

    if (filteredBooks.length === 0) {
      return (
        <div className="rounded-sm border border-dashed border-[#ddd8cf] bg-[#fbfaf8] px-6 py-14 text-center">
          <BookOpen className="mx-auto mb-4 h-16 w-16 text-primary/35" strokeWidth={1.3} />
          <p className="text-sm text-slate-600">
            {searchQuery
              ? "No books found matching your search."
              : activeCategory === "All"
              ? "No books available yet."
              : `No books found in ${activeCategory} category.`}
          </p>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="asi-outline-light-btn mt-5 !py-2.5 !text-[0.72rem]"
            >
              Clear Search
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredBooks.map((book, index) => {
          const displayDate = book.publishDate || book.uploadDate;
          return (
            <Reveal
              key={book.id}
              direction="up"
              delay={Math.min(index, 5) * 0.05}
              className="h-full"
            >
              <article className="asi-panel group flex h-full flex-col overflow-hidden">
                <div className="relative h-52 shrink-0 overflow-hidden bg-gradient-to-br from-[#dfe8ef] via-[#eef2f5] to-[#f7f3ea]">
                  {book.coverImage ? (
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <BookOpen className="h-20 w-20 text-primary/35" strokeWidth={1.2} />
                    </div>
                  )}

                  {book.fileUrl && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#172b45]/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Link
                        to={`/library/${book.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          openReader(book);
                        }}
                        className="asi-gold-btn !px-5 !py-2.5 !text-[0.72rem]"
                      >
                        <BookOpen className="h-4 w-4" />
                        Read
                      </Link>
                    </div>
                  )}

                  {book.featured && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-sm bg-accent px-2.5 py-1 font-ui text-[0.62rem] font-bold uppercase tracking-[0.12em] text-navy shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 font-ui text-[1.02rem] font-bold leading-snug text-navy transition-colors group-hover:text-primary">
                    {book.title}
                  </h3>

                  <div className="mt-2 space-y-1 text-[0.76rem] text-slate-600">
                    {book.author && (
                      <p className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-primary" strokeWidth={1.8} />
                        {book.author}
                      </p>
                    )}
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-primary" strokeWidth={1.8} />
                      {displayDate
                        ? new Date(displayDate).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "N/A"}
                    </p>
                  </div>

                  <p className="mt-3 line-clamp-3 flex-1 text-[0.88rem] leading-relaxed text-slate-600">
                    {book.description ? truncateWords(book.description, 40) : ""}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#efe9dd] pt-4">
                    <span className="asi-chip whitespace-nowrap !text-[0.62rem]">
                      {book.category}
                    </span>
                    {book.fileUrl && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        <Link
                          to={`/library/${book.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            openReader(book);
                          }}
                          className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-primary/35 px-2.5 font-ui text-[0.72rem] font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Read
                        </Link>
                        <a
                          href={buildApiUrl(`/api/books/${book.id}/download`)}
                          onClick={(e) => e.stopPropagation()}
                          title="Download"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-primary/35 text-primary transition-colors hover:bg-primary hover:text-white"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span className="sr-only">Download</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    );
  };

  return (
    <Layout>
      <PageHero
        title="Resource Library"
        description="Access our collection of books, articles, and resources organized by category."
      />

      <StripSection label="Resources" tone="white">
        <SectionIntro
          title="Browse the Library"
          description="Search by title, author, or description, then narrow by date or category."
        />

        {/* Search and Filter */}
        <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-7">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              aria-label="Search books"
              placeholder="Search books by title, author, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 w-full rounded-sm border border-[#ddd8cf] bg-[#fbfaf8] pl-10 pr-3.5 text-sm text-navy outline-none transition-colors placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 lg:col-span-5 lg:justify-end">
            <FilterIcon className="h-4 w-4 text-primary" />
            <span>
              {filteredBooks.length} book{filteredBooks.length !== 1 ? "s" : ""} found
            </span>
          </div>
        </div>

        {/* Date Filter */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#efe9dd] pt-5">
          <span className="mr-1 inline-flex items-center gap-1.5 text-[0.78rem] text-slate-600">
            <Calendar className="h-4 w-4 text-primary" />
            Filter by date:
          </span>
          {(
            [
              { value: "all", label: "All" },
              { value: "past", label: "Past" },
              { value: "ongoing", label: "Recent" },
              { value: "future", label: "Future" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setDateFilter(opt.value)}
              className={`${pillBase} !px-3.5 !py-1.5 ${dateFilter === opt.value ? pillActive : pillIdle}`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="mt-4 flex flex-wrap gap-2 pb-2">
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className={`${pillBase} ${activeCategory === "All" ? pillActive : pillIdle}`}
          >
            All
          </button>
          {BOOK_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`${pillBase} ${activeCategory === category ? pillActive : pillIdle}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-7">{renderBooks()}</div>
      </StripSection>

      <Dialog
        open={readerOpen}
        onOpenChange={(open) => {
          setReaderOpen(open);
          if (!open) {
            setReaderBook(null);
            navigate("/library", { replace: true });
          }
        }}
      >
        <DialogContent className="max-w-5xl overflow-hidden p-0">
          <div className="sticky top-0 z-10 border-b border-[#e7e0d4] bg-[#fbfaf8] p-4 pt-10 md:pt-4">
            <DialogHeader>
              <DialogTitle className="asi-display text-lg text-navy">
                {readerBook?.title || "Book Reader"}
              </DialogTitle>
            </DialogHeader>
          </div>

          <div className="sticky top-[72px] z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#e7e0d4] bg-white px-4 py-3 md:top-[56px]">
            <div className="min-w-[110px] text-sm text-slate-600">
              {pdfNumPages ? `${pdfNumPages} pages` : "Loading pages..."}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() =>
                  setPdfScale((s) => Math.max(0.7, Math.round((s - 0.1) * 10) / 10))
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#ddd8cf] text-primary transition-colors hover:bg-primary hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="min-w-[70px] text-center text-sm font-semibold text-navy">
                {Math.round(pdfScale * 100)}%
              </div>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() =>
                  setPdfScale((s) => Math.min(2.0, Math.round((s + 0.1) * 10) / 10))
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#ddd8cf] text-primary transition-colors hover:bg-primary hover:text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={pdfContainerRef} className="h-[80vh] w-full overflow-auto bg-[#eef2f5]">
            {readerBook ? (
              <div className="flex flex-col items-center gap-4 py-6">
                <Document
                  key={`${readerBook?.id || "book"}-${pdfRequestKey}`}
                  file={pdfUrl}
                  onLoadSuccess={({ numPages }) => {
                    setPdfNumPages(numPages);
                    setPdfError(null);
                    setPagesToRender((prev) => Math.min(numPages, Math.max(prev, 3)));
                  }}
                  onLoadError={(err: any) => {
                    console.error("PDF load error:", err);
                    setPdfError("Failed to load this book. Please try again.");
                  }}
                  loading={
                    <div className="flex h-[60vh] w-full items-center justify-center text-sm text-slate-600">
                      Loading book...
                    </div>
                  }
                  error={
                    <div className="flex h-[60vh] w-full items-center justify-center text-sm text-destructive">
                      Failed to load book.
                    </div>
                  }
                >
                  {pdfError ? (
                    <div className="flex h-[60vh] w-full items-center justify-center text-sm text-destructive">
                      {pdfError}
                    </div>
                  ) : (
                    Array.from({ length: Math.min(pdfNumPages, pagesToRender) }, (_, index) => (
                      <Page
                        key={`page_${index + 1}`}
                        pageNumber={index + 1}
                        scale={pdfScale}
                        width={pdfContainerWidth ? Math.min(pdfContainerWidth - 32, 900) : undefined}
                        renderAnnotationLayer={false}
                        renderTextLayer={false}
                      />
                    ))
                  )}
                </Document>
                {pdfNumPages > pagesToRender && (
                  <div className="pb-6 text-xs text-slate-600">Loading more pages...</div>
                )}
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-slate-600">
                No book selected.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
