import { DownloadIcon, UserIcon } from "lucide-react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Button } from "./ui/button";

export function Intro() {
  return (
    <section
      id="about"
      className="pt-10 pb-20 sm:pt-14 max-w-(--breakpoint-xl) mx-auto px-6"
    >
      <div className="text-center">
        <p className="font-semibold text-brand-text">{site.headline}</p>
        <h1 className="mt-5 max-w-4xl mx-auto text-4xl sm:text-5xl md:text-6xl leading-[1.1] font-semibold tracking-tighter text-balance">
          Hi, I&apos;m {site.name}
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
          {site.intro}
        </p>
        <div className="mt-9 flex flex-wrap gap-4 justify-center">
          <Button asChild size="lg" variant="brand">
            <a href={asset(site.cv)} download={site.cvName}>
              <DownloadIcon /> Download CV
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#projects">See my projects</a>
          </Button>
        </div>
      </div>

      <div className="mt-14 border rounded-lg bg-muted p-2">
        <div className="relative overflow-hidden bg-background rounded border p-6 sm:p-10 grid gap-8 md:grid-cols-[280px_1fr] md:gap-12 md:items-center">
          <div className="dashed-grid" />
          <div className="relative mx-auto w-full max-w-[280px] aspect-[4/5] rounded-lg border bg-muted overflow-hidden">
            {site.photo ? (
              // biome-ignore lint/performance/noImgElement: static export
              <img
                src={asset(site.photo)}
                alt={`Portrait of ${site.name}`}
                className="size-full object-cover"
              />
            ) : (
              <div className="size-full flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <UserIcon className="size-14 stroke-1" />
                [Your photo]
              </div>
            )}
          </div>
          <div className="relative">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
              {site.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-9 text-muted-foreground">Interests</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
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
      </div>
    </section>
  );
}
