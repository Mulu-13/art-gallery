import hero from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <main className="min-h-screen px-6 py-12 md:px-12">
      <section className="mx-auto max-w-6xl space-y-16">
        {/* Hero / Intro Section */}
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              About Misgina Reda
            </h1>
            <div className="h-1.5 w-20 rounded-full bg-primary" />
            <p className="text-lg leading-relaxed text-muted-foreground">
              Misgina Reda is an artist who breathes life into canvases through a unique blend of texture, color, and storytelling. Based in Ethiopia, Misgina's work explores the intersection of traditional heritage and modern expression.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              With a focus on oil and acrylic mediums, the studio is a space of constant experimentation. Whether capturing the quiet dignity of a portrait or the chaotic beauty of an abstract landscape, Misgina invites viewers to pause and discover the layers beneath the surface.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg">
                <a href="/contact">Get in Touch</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/gallery">View Portfolio</a>
              </Button>
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted/20 shadow-xl sm:aspect-[4/3] md:aspect-auto md:h-full">
            <img
              src={hero}
              alt="Misgina Reda working in the studio"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>

        {/* Values Grid Section */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Vision",
              desc: "Create a space where every visitor can discover art that resonates, feel the process, and connect with the story behind each piece.",
              icon: "👁️",
            },
            {
              title: "Process",
              desc: "Each work begins with a seed of an idea, grows through sketches and color studies, and finishes with layered textures.",
              icon: "🎨",
            },
            {
              title: "Studio",
              desc: "A sunlit studio is the workshop for exploration—where materials, music, and curiosity meet to create something unexpected.",
              icon: "🏠",
            },
            {
              title: "Inspiration",
              desc: "Nature, memory, and moments of quiet observation are translated into bold compositions and soft details alike.",
              icon: "✨",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Philosophy / Quote Section */}
        <div className="rounded-3xl bg-muted/30 p-8 text-center sm:p-16">
          <blockquote className="mx-auto max-w-2xl text-xl font-medium italic leading-relaxed text-foreground sm:text-2xl">
            "Art is not just about what you see, but what you feel when you stand in front of it. My goal is to capture emotions that words cannot express."
          </blockquote>
          <cite className="mt-6 block text-sm font-semibold not-italic text-muted-foreground">
            — Misgina Reda
          </cite>
        </div>
      </section>
    </main>
  );
}
