import React from "react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <main className="min-h-screen px-6 py-12 md:px-12">
      <section className="mx-auto max-w-6xl space-y-16">
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Let’s Create Together
            </h1>
            <div className="h-1.5 w-20 rounded-full bg-primary" />
            <p className="text-lg leading-relaxed text-muted-foreground">
              Have a question, commission request, or just want to say hello? Send a note using the form, or reach out through the channels below. I’ll get back to you as soon as possible.
            </p>

            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-semibold text-foreground">Other ways to connect</h3>
              <div className="flex flex-col space-y-3">
                 <a href="mailto:hello@misgina.com" className="group inline-flex items-center gap-3 text-muted-foreground transition hover:text-primary">
                  <span className="text-xl">✉️</span>
                  <span className="font-medium">hello@misgina.com</span>
                </a>
                <a href="#" className="group inline-flex items-center gap-3 text-muted-foreground transition hover:text-primary">
                  <span className="text-xl">📸</span>
                  <span className="font-medium">Instagram – @misginareda</span>
                </a>
                 <a href="#" className="group inline-flex items-center gap-3 text-muted-foreground transition hover:text-primary">
                  <span className="text-xl">🎨</span>
                  <span className="font-medium">Behance – /misginareda</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-border bg-card p-8 shadow-lg">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <h2 className="text-2xl font-semibold text-foreground">Send a Message</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block sm:col-span-1">
                    <span className="text-sm font-medium text-foreground">First Name</span>
                    <input
                      type="text"
                      placeholder="Your first name"
                      className="mt-2 block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                    />
                  </label>
                  <label className="block sm:col-span-1">
                    <span className="text-sm font-medium text-foreground">Last Name</span>
                    <input
                      type="text"
                      placeholder="Your last name"
                      className="mt-2 block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-sm font-medium text-foreground">Email Address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-foreground">Message</span>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project, ask a question, or just say hi..."
                    className="mt-2 block w-full resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                  />
                </label>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
