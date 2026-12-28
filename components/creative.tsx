import { ArrowUpRightIcon, ClapperboardIcon, ImageIcon } from "lucide-react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Section } from "./section";
import { Button } from "./ui/button";

export function Creative() {
  return (
    <Section
      id="creative"
      title="Creative Projects"
      intro="The design and video side of my work."
    >
      {site.creativeProjects.length === 0 ? (
        <div className="rounded-lg border bg-muted p-1">
          <div className="relative overflow-hidden rounded-md border bg-card px-6 py-16 text-center">
            <div className="dashed-grid" />
            <ClapperboardIcon className="relative mx-auto size-10 stroke-1 text-brand-text" />
            <p className="relative mt-4 text-xl font-semibold tracking-tight">
              Coming soon
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.creativeProjects.map((project) => (
            <article
              key={project.title}
              className="hover-card rounded-lg border bg-muted p-1"
            >
              <div className="h-full flex flex-col rounded-md border bg-card overflow-hidden">
                <div className="aspect-[4/5] border-b bg-background flex items-center justify-center overflow-hidden">
                  {project.image ? (
                    // biome-ignore lint/performance/noImgElement: static export
                    <img
                      src={asset(project.image)}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="size-10 stroke-1 text-brand-text" />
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
                  {project.link && (
                    <Button asChild variant="brand" className="mt-5">
                      <a href={project.link} target="_blank" rel="noreferrer">
                        View project <ArrowUpRightIcon />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}
