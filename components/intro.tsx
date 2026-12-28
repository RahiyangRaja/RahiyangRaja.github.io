import { DownloadIcon, GithubIcon, LinkedinIcon, UserIcon } from "lucide-react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Button } from "./ui/button";

export function Intro() {
  return (
    <section
      id="about"
      className="pt-8 pb-20 sm:pt-12 max-w-(--breakpoint-xl) mx-auto px-6"
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_340px] lg:gap-20 lg:items-center">
        <div className="clear-behind">
          <p className="font-semibold text-brand-text">{site.headline}</p>
          <h1 className="mt-5 text-4xl sm:text-6xl xl:text-7xl leading-[1.05] font-semibold tracking-tighter text-balance">
            Hi, I&apos;m {site.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
            {site.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="brand">
              <a href={asset(site.cv)} download={site.cvName}>
                <DownloadIcon /> Download CV
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#projects">See my projects</a>
            </Button>
          </div>
          <div className="mt-7 flex gap-6 font-medium">
            <a
              href={site.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 py-2 transition-colors hover:text-brand-text"
            >
              <LinkedinIcon className="size-5" /> LinkedIn
            </a>
            <a
              href={site.contact.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 py-2 transition-colors hover:text-brand-text"
            >
              <GithubIcon className="size-5" /> GitHub
            </a>
          </div>
        </div>

        <div className="relative w-[calc(100%-1.25rem)] max-w-[320px] mb-5 max-lg:mx-auto lg:w-[320px]">
          <div className="photo-halftone" />
          <div className="relative aspect-[4/5] rounded-lg border bg-muted overflow-hidden">
            {site.photo ? (
              // biome-ignore lint/performance/noImgElement: static export
              <img
                src={asset(site.photo)}
                alt={`Portrait of ${site.name}`}
                className="size-full object-cover"
              />
            ) : (
              <div className="size-full flex items-center justify-center text-muted-foreground">
                <UserIcon className="size-14 stroke-1" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 rounded-lg border bg-muted p-1 grid gap-1 grid-cols-2 lg:grid-cols-4">
        <dl className="contents">
          {site.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-md border bg-card p-4 sm:p-6"
            >
              <dt className="text-sm sm:text-base text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-2 text-lg sm:text-2xl font-semibold tracking-tight">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="rounded-md border bg-card p-4 sm:p-6 col-span-2 lg:col-span-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
          <h2 className="text-muted-foreground">Interests</h2>
          <ul className="flex flex-wrap gap-2">
            {site.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-brand-text/40 bg-background px-4 py-1.5 font-medium text-brand-text"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
