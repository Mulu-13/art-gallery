import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-12">
        <p>© {new Date().getFullYear()} My Art Gallery. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#"
            className="hover:text-foreground hover:underline"
          >
            Privacy
          </a>
          <a
            href="#"
            className="hover:text-foreground hover:underline"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
