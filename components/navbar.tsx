"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

const links = [
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Experience", href: "#experience" },
  { title: "Creative", href: "#creative" },
  { title: "Skills", href: "#skills" },
  { title: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="px-6 max-w-(--breakpoint-xl) mx-auto">
      <nav className="h-20 flex items-center justify-between w-full">
        <a href="#about" className="text-lg font-semibold tracking-tight">
          {site.shortName}
        </a>

        <div className="hidden md:flex gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-brand-text"
            >
              {link.title}
            </a>
          ))}
        </div>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden -mr-2.5 size-11 flex items-center justify-center"
          >
            {open ? <XIcon /> : <MenuIcon />}
          </PopoverTrigger>
          <PopoverContent
            align="end"
            // Returning focus to the button would cancel the scroll to a section
            onCloseAutoFocus={(event) => event.preventDefault()}
            className="w-[calc(100vw-3rem)] p-2 flex flex-col"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-4 py-3 text-lg font-medium hover:bg-accent"
              >
                {link.title}
              </a>
            ))}
          </PopoverContent>
        </Popover>
      </nav>
    </header>
  );
}
