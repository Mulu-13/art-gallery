import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { galleryItems } from "@/data/gallery";

const ITEMS_PER_PAGE = 6;

const TAG_CATEGORIES = {
  Subjects: ["Portraits", "Landscapes", "Abstract", "Still Life", "Religious / Spiritual", "Cultural / Traditional"],
  Styles: ["Realism", "Expressionism", "Modern", "Impressionism"],
  Mediums: ["Oil Paintings", "Acrylic", "Watercolor", "Mixed Media"],
};

const GalleryItem = React.memo(({ item, index, onClick }) => {
  const [isLowLoaded, setIsLowLoaded] = useState(false);
  const [isHighLoaded, setIsHighLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onClick(index)}
      className="group relative mb-6 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-card shadow-sm transition-all hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <div className="relative">
        <img
          src={item.placeholder}
          alt=""
          aria-hidden="true"
          className="block h-auto w-full blur-xl"
        />

        <img
          src={item.lowRes}
          alt=""
          aria-hidden="true"
          loading="lazy"
          onLoad={() => setIsLowLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            isLowLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          onLoad={() => setIsHighLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            isHighLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <h3 className="text-lg font-semibold text-white drop-shadow">{item.title}</h3>
        <p className="mt-2 text-sm text-white/90 line-clamp-2">{item.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags?.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-white/20 px-2 py-0.5 text-[0.6rem] font-medium text-white backdrop-blur-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
});

function Lightbox({ items, selectedIndex, onClose, onPrev, onNext, onSelect }) {
  const item = items[selectedIndex];
  const [isLowLoaded, setIsLowLoaded] = useState(false);
  const [isHighLoaded, setIsHighLoaded] = useState(false);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setIsLowLoaded(false);
    setIsHighLoaded(false);
    setScale(1);
    setPosition({ x: 50, y: 50 });
  }, [selectedIndex]);

  const handleZoomToggle = useCallback((e) => {
    e.stopPropagation();
    if (scale === 1) {
      setScale(2.5);
      // Set initial focus point to where user clicked
      const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 100;
      const y = ((e.clientY - top) / height) * 100;
      setPosition({ x, y });
    } else {
      setScale(1);
      setPosition({ x: 50, y: 50 });
    }
  }, [scale]);

  const handleMouseMove = useCallback((e) => {
    if (scale === 1) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setPosition({ x, y });
  }, [scale]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.error("Error attempting to exit fullscreen:", err);
      });
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        // If in fullscreen, let browser handle exit; only close lightbox if not fullscreen
        if (!document.fullscreenElement) onClose();
      }
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, onClose, onPrev, onNext]);

  const relatedWorks = useMemo(() => {
    if (!item) return [];
    return items
      .map((other, idx) => {
        if (idx === selectedIndex) return null;
        // Calculate relevance score based on shared tags
        const shared = other.tags?.filter((t) => item.tags?.includes(t)).length || 0;
        // Prefer items with shared tags, fall back to sequential neighbors if score is 0
        const proximity = -Math.abs(idx - selectedIndex); // Tie-breaker: closer in list
        return { ...other, originalIndex: idx, score: shared, proximity };
      }).filter(Boolean)
      .sort((a, b) => b.score - a.score || b.proximity - a.proximity)
      .slice(0, 3);
  }, [item, items, selectedIndex]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* <div className="absolute inset-0 -z-10 overflow-hidden bg-black">
        <img
          src={item.lowRes}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-60 blur-3xl"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div> */}

      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden bg-background shadow-2xl transition-all ${
          isFullscreen
            ? "h-full max-w-none rounded-none border-0"
            : "max-h-[90vh] max-w-7xl rounded-3xl border border-white/10"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full border border-border bg-background/80 px-3 py-2 text-sm text-muted-foreground shadow-sm transition hover:bg-background"
          aria-label="Close lightbox"
        >
          ✕
        </button>

        <button
          onClick={toggleFullscreen}
          className="absolute right-16 top-4 z-20 rounded-full border border-border bg-background/80 px-3 py-2 text-muted-foreground shadow-sm transition hover:bg-background"
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isFullscreen ? (
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            ) : (
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            )}
          </svg>
        </button>

        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-border bg-background/80 px-3 py-2 text-xl text-muted-foreground shadow-sm transition hover:bg-background"
          aria-label="Previous"
        >
          ‹
        </button>

        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-border bg-background/80 px-3 py-2 text-xl text-muted-foreground shadow-sm transition hover:bg-background"
          aria-label="Next"
        >
          ›
        </button>

        <figure className="group relative h-full w-full">
          <div
            className="relative flex h-full w-full items-center justify-center transition-transform duration-200 ease-out"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: `${position.x}% ${position.y}%`,
              cursor: scale > 1 ? "zoom-out" : "zoom-in",
            }}
            onClick={handleZoomToggle}
            onMouseMove={handleMouseMove}
          >
            <div className="absolute inset-0">
              <img
                src={item.placeholder}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover blur-2xl"
              />
            </div>

            {/* <img
              src={item.lowRes}
              alt=""
              aria-hidden="true"
              loading="lazy"
              onLoad={() => setIsLowLoaded(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                isLowLoaded ? "opacity-100" : "opacity-0"
              }`}
            /> */}

            <img
              className={`relative z-10 mx-auto max-h-[80vh] w-auto max-w-full object-contain transition-opacity duration-500 ${
                isHighLoaded ? "opacity-100" : "opacity-0"
              }`}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              onLoad={() => setIsHighLoaded(true)}
            />
          </div>

          <figcaption
            className={`absolute bottom-0 left-0 right-0 rounded-b-3xl bg-gradient-to-t from-black/90 via-black/50 to-transparent px-6 py-6 text-left text-sm text-white opacity-0 transition-opacity duration-300 ${
              scale === 1 ? "group-hover:opacity-100" : "pointer-events-none hidden"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-lg font-semibold">{item.title}</span>
                <div className="mt-1 flex flex-wrap gap-2">
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/15 px-3 py-1 text-[0.65rem] font-semibold text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-xs opacity-80">{item.photographer}</span>
            </div>
            <p className="mt-4 text-sm text-white/80">{item.description}</p>

            {relatedWorks.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-xs font-semibold text-white/70">Related Works</p>
                <div className="mt-3 flex gap-3">
                  {relatedWorks.map((work) => (
                    <button
                      key={work.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(work.originalIndex);
                      }}
                      className="group relative h-16 w-16 overflow-hidden rounded-lg border border-white/10 transition hover:scale-105 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50"
                      title={work.title}
                    >
                      <img
                        src={work.lowRes}
                        alt={work.title}
                        className="h-full w-full object-cover transition group-hover:opacity-80"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const sentinelRef = useRef(null);

  const groupedTags = useMemo(() => {
    const presentTags = new Set();
    galleryItems.forEach((item) => item.tags?.forEach((tag) => presentTags.add(tag)));

    const groups = [];
    const usedTags = new Set();

    Object.entries(TAG_CATEGORIES).forEach(([category, tags]) => {
      const categoryTags = tags.filter((tag) => presentTags.has(tag));
      if (categoryTags.length > 0) {
        groups.push({ name: category, tags: categoryTags });
        categoryTags.forEach((t) => usedTags.add(t));
      }
    });

    const otherTags = Array.from(presentTags).filter((t) => !usedTags.has(t));
    if (otherTags.length > 0) {
      groups.push({ name: "Other", tags: otherTags.sort() });
    }
    return groups;
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedTags.length === 0) return galleryItems;
    return galleryItems.filter((item) =>
      selectedTags.every((tag) => item.tags?.includes(tag))
    );
  }, [selectedTags]);

  const items = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const openLightbox = useCallback((index) => setSelectedIndex(index), []);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const goPrev = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + items.length) % items.length
    );
  }, [items.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % items.length
    );
  }, [items.length]);

  const toggleTag = useCallback((tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setVisibleCount(ITEMS_PER_PAGE);
    setSelectedIndex(null);
  }, []);

  useEffect(() => {
    if (!sentinelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && visibleCount < filteredItems.length) {
          setVisibleCount((current) =>
            Math.min(current + ITEMS_PER_PAGE, filteredItems.length)
          );
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [visibleCount, filteredItems.length]);

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 md:px-12">
      <section className="mx-auto max-w-6xl rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold text-foreground sm:text-5xl">Gallery</h1>
          <p className="mt-4 text-base text-muted-foreground">
            Explore a curated collection with immersive previews and a full-screen lightbox.
          </p>
        </header>

        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsFiltersOpen((prev) => !prev)}
              className={`flex items-center gap-2 rounded-full border border-border px-6 py-2 text-sm font-semibold transition hover:bg-muted/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                isFiltersOpen ? "bg-muted/10" : "bg-card shadow-sm"
              }`}
            >
              <span className="text-lg" role="img" aria-label="filter">🎨</span> {isFiltersOpen ? "Close Filters" : "Filter Artwork"}
            </button>

            {selectedTags.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTags([]);
                  setVisibleCount(ITEMS_PER_PAGE);
                }}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
              >
                Clear ({selectedTags.length})
              </button>
            )}
          </div>

          {isFiltersOpen ? (
            <div className="grid w-full gap-8 rounded-3xl border border-border bg-muted/30 p-6 sm:grid-cols-2 lg:grid-cols-3 animate-in fade-in zoom-in-95 duration-200">
              {groupedTags.map((group) => (
                <div key={group.name} className="flex flex-col gap-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{group.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.tags.map((tag) => {
                      const isActive = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`rounded-full border px-3 py-1 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                            isActive
                              ? "border-primary bg-primary text-primary-foreground shadow-sm"
                              : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            selectedTags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 animate-in fade-in slide-in-from-top-2">
                {selectedTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                    <button
                      onClick={() => toggleTag(tag)}
                      className="ml-1 rounded-full hover:bg-primary/20"
                      aria-label={`Remove ${tag} filter`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )
          )}
        </div>
      </section>

      {filteredItems.length > 0 ? (
        <section className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-2 xl:columns-3">
          {items.map((item, index) => (
            <GalleryItem key={item.id} item={item} index={index} onClick={openLightbox} />
          ))}
        </section>
      ) : (
        <div className="mt-20 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-300">
          <div className="rounded-full bg-muted/30 p-6">
            <span className="text-4xl" role="img" aria-label="search">🔍</span>
          </div>
          <h3 className="mt-6 text-xl font-semibold text-foreground">No artworks found</h3>
          <p className="mt-2 max-w-md text-muted-foreground">
            We couldn't find any pieces matching that specific combination of filters. Try removing a tag or clearing your selection.
          </p>
          <button
            onClick={() => {
              setSelectedTags([]);
              setVisibleCount(ITEMS_PER_PAGE);
            }}
            className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            Clear all filters
          </button>
        </div>
      )}

      {visibleCount < filteredItems.length && (
        <div ref={sentinelRef} className="mt-8 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm text-muted-foreground shadow-sm">
            <span className="animate-pulse">Loading more…</span>
          </div>
        </div>
      )}

      {selectedIndex !== null && (
        <Lightbox
          items={items}
          selectedIndex={selectedIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
          onSelect={setSelectedIndex}
        />
      )}

      <footer className="mt-14 text-center text-sm text-muted-foreground">
        Tip: Keep scrolling to load more images; use <span className="font-semibold">←</span> / <span className="font-semibold">→</span> in the lightbox.
      </footer>
    </main>
  );
}
