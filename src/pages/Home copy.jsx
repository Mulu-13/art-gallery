import React from "react";
import hero from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-[95vh] px-6 py-12 md:px-12">
      <section className="relative mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 shadow-2xl md:grid-cols-3">
        <div className="relative z-10 flex min-h-[60vh] flex-col justify-center gap-6 px-6 py-14 text-white md:px-16">
          <p className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/80 shadow-sm">
            New collection • Fresh inspiration
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Misgina Reda’s Studio
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/80">
            Step into a world of bold color and quiet detail — crafted by Misgina Reda.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="default" size="lg" asChild>
              <a href="/gallery">Explore the Gallery</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/about">Meet the Artist</a>
            </Button>
          </div>
        </div>

        <div className="relative col-span-2 flex items-center justify-center bg-black/20 p-6">
          <div className="relative w-full max-w-2xl flex-1 overflow-hidden rounded-3xl bg-slate-950/30 shadow-lg">
            <img
              src={hero}
              alt="Artist painting in a sunlit studio"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground">Curated Collections</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Discover gallery pieces organized by style, medium, and story.
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground">Artist Journey</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Learn about the vision and process behind the artwork.
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground">Stay Connected</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Reach out via the contact page for commissions or questions.
          </p>
        </article>
      </section>
    </main>
  );
}
