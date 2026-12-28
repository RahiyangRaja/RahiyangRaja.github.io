import { ArrowUpRightIcon, GithubIcon, ImageIcon } from "lucide-react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Section } from "./section";
import { Button } from "./ui/button";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Selected work, what it was for, and the tools behind it."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {site.projects.map((project) => (
          <article
            key={project.title}
            className="hover-card rounded-lg border bg-muted p-1"
          >
            <div className="h-full flex flex-col rounded-md border bg-card overflow-hidden">
              <div className="relative aspect-video border-b bg-background flex items-center justify-center overflow-hidden">
                {project.image ? (
                  // biome-ignore lint/performance/noImgElement: static export
                  <img
                    src={asset(project.image)}
                    alt=""
                    className="size-full object-cover object-top"
                  />
                ) : (
                  <>
                    <div className="dashed-grid" />
                    <ImageIcon className="size-10 stroke-1 text-brand-text" />
                  </>
                )}
              </div>
              <div className="flex grow flex-col items-start p-6">
                <h3 className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-auto pt-5 text-sm font-medium text-brand-text">
                  {project.tools.join(", ")}
                </p>
                {project.team && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.team}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.live && (
                    <Button asChild variant="brand">
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Live dashboard <ArrowUpRightIcon />
                      </a>
                    </Button>
                  )}
                  {project.code && (
                    <Button asChild variant="outline">
                      <a href={project.code} target="_blank" rel="noreferrer">
                        <GithubIcon /> Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
