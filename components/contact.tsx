import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "lucide-react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Button } from "./ui/button";

export function Contact() {
  const { email, linkedin, github } = site.contact;
  return (
    <section
      id="contact"
      className="max-w-(--breakpoint-xl) mx-auto px-6 pb-10"
    >
      <div className="dark relative overflow-hidden rounded-lg bg-[oklch(0.25_0.11_295)] text-foreground text-center py-20 px-6 sm:px-10">
        <div className="dashed-grid" />
        <div className="relative">
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tighter leading-[1.1] text-balance">
            Thanks for reading. Let&apos;s talk.
          </h2>
          <p className="mt-5 text-lg text-foreground/80 text-balance">
            Email is the quickest way to reach me.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <a href={`mailto:${email}`}>
                <MailIcon /> {email}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={asset(site.cv)} download={site.cvName}>
                <DownloadIcon /> Download CV
              </a>
            </Button>
          </div>
          <div className="mt-8 flex justify-center gap-8 font-medium">
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 py-2 underline-offset-4 hover:underline"
            >
              <LinkedinIcon className="size-5" /> LinkedIn
            </a>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 py-2 underline-offset-4 hover:underline"
            >
              <GithubIcon className="size-5" /> GitHub
            </a>
          </div>
        </div>
      </div>
      <footer className="pt-10 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} {site.name}
      </footer>
    </section>
  );
}
