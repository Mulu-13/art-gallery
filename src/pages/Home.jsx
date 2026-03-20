import React, { useState, useRef, useEffect } from "react";
import { galleryItems } from "@/data/gallery";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const heroImages = galleryItems.slice(0, 4);

  useEffect(() => {
    if (heroImages.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    // Calculate normalized position (-0.5 to 0.5)
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Interactive 3D Hero Section */}
      <section
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex min-h-[90vh] flex-col-reverse items-center justify-center gap-12 overflow-hidden px-6 py-20 md:flex-row md:justify-between md:px-12 lg:px-20"
      >
        {/* Background Gradients */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-20 -top-20 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -right-20 h-[600px] w-[600px] rounded-full bg-blue-500/5 blur-3xl" />
        </div>

        {/* Text Content */}
        <div className="relative z-10 max-w-2xl space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1 text-sm font-medium text-muted-foreground backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Welcome to the Studio
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Art that <span className="text-primary">Breathes</span> <br />
            Life & Culture.
          </h1>

          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground md:mx-0">
            Experience the vibrant soul of Ethiopia through oil, acrylic, and mixed media. A journey of texture, light, and emotion.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20 transition-transform hover:scale-105" asChild>
              <a href="/gallery">View Gallery</a>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base" asChild>
              <a href="/contact">Commissions</a>
            </Button>
          </div>
        </div>

        {/* 3D Floating Image Card */}
        <div className="relative w-full max-w-md md:max-w-lg lg:mr-8" style={{ perspective: "1000px" }}>
          <div
            className="relative rounded-3xl bg-gradient-to-br from-white/10 to-white/5 p-4 shadow-2xl backdrop-blur-sm transition-transform duration-200 ease-out"
            style={{
              transform: `rotateY(${mousePos.x * 12}deg) rotateX(${mousePos.y * -12}deg) scale(1.02)`,
              transformStyle: "preserve-3d",
            }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-inner">
              {heroImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
                    index === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>

            {/* Floating Elements (Parallax) */}
            <div
              className="absolute -bottom-6 -left-6 z-20 rounded-2xl border border-white/20 bg-background/90 p-4 shadow-xl backdrop-blur-md"
              style={{
                transform: `translateZ(60px) translateX(${mousePos.x * -15}px) translateY(${mousePos.y * -15}px)`,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-8 w-8 overflow-hidden rounded-full border-2 border-background bg-muted">
                      {galleryItems[i] && <img src={galleryItems[i].lowRes} className="h-full w-full object-cover" alt="" />}
                    </div>
                  ))}
                </div>
                <div className="text-xs">
                  <p className="font-bold text-foreground">100+ Artworks</p>
                  <p className="text-muted-foreground">Curated Collection</p>
                </div>
              </div>
            </div>

            <div
              className="absolute -right-4 -top-4 z-0 h-24 w-24 rounded-full bg-primary/20 blur-2xl"
              style={{ transform: `translateZ(-20px)` }}
            />
          </div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <header className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Featured Artworks</h2>
          <p className="mt-4 text-base text-muted-foreground">
            A glimpse into the latest creations from the studio.
          </p>
        </header>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.slice(0, 3).map((item) => (
            <a
              key={item.id}
              href="/gallery"
              className="group relative block overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-6 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm text-white/90">{item.tags[0]}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="default" size="lg" asChild>
            <a href="/gallery">Browse all artwork</a>
          </Button>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Explore by Theme</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Whether you are drawn to the spiritual depth of religious themes or the vibrant daily life of cultural traditions, browse the collection by the stories that speak to you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Portraits", "Religious / Spiritual", "Cultural / Traditional", "Landscapes"].map((tag) => (
                  <span key={tag} className="rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm ring-1 ring-black/5">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <Button variant="outline" size="lg" asChild>
                  <a href="/gallery">View All Collections</a>
                </Button>
              </div>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-background shadow-xl sm:aspect-video md:aspect-square">
              <img src={galleryItems[3]?.src} alt="" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
