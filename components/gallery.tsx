"use client";

import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
} from "lucide-react";
import { type CSSProperties, useRef, useState } from "react";
import type { CreativeFolder, CreativeItem } from "@/content/site";
import { asset } from "@/lib/asset";
import { Folder } from "./folder";
import { Button } from "./ui/button";

const control =
  "flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25";

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function Gallery({ folders }: { folders: CreativeFolder[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<CreativeItem>();
  const [folder, setFolder] = useState<CreativeFolder>();
  const [project, setProject] = useState<CreativeFolder["projects"][number]>();
  const all = project?.items ?? [];

  const go = (nextFolder?: CreativeFolder, nextProject?: typeof project) => {
    setFolder(nextFolder);
    setProject(nextProject);
    // The button that was pressed is gone, so keep keyboard users in place
    top.current?.focus({ preventScroll: true });
  };

  const step = (by: number) =>
    setCurrent((item) => {
      const index = all.findIndex((other) => other.file === item?.file);
      return all[(index + by + all.length) % all.length];
    });

  return (
    <>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for forms */}
      <div
        ref={top}
        role="group"
        tabIndex={-1}
        aria-label={["Creative folders", folder?.title, project?.title]
          .filter(Boolean)
          .join(", ")}
        className="outline-none"
      >
        {folder && (
          <div className="mb-8 flex items-center gap-3">
            <button
              type="button"
              aria-label="Back"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border bg-background transition-colors hover:bg-muted"
              onClick={() => go(project && folder)}
            >
              <ArrowLeftIcon className="size-5" />
            </button>
            <div>
              <p className="text-sm text-muted-foreground">
                {project ? folder.title : "All folders"}
              </p>
              <h3 className="text-2xl font-semibold leading-tight tracking-tight">
                {project ? project.title : folder.title}
              </h3>
            </div>
          </div>
        )}

        {!folder && (
          <ul className="folders folder-contents">
            {folders.map((entry) => (
              <li key={entry.title}>
                <Folder
                  title={entry.title}
                  note={count(entry.projects.length, "project")}
                  files={
                    entry.projects.length > 2
                      ? entry.projects.map(({ items }) => items[0].file)
                      : entry.projects.flatMap(({ items }) =>
                          items.map((item) => item.file),
                        )
                  }
                  onOpen={() => go(entry)}
                />
              </li>
            ))}
          </ul>
        )}

        {folder && !project && (
          <ul key={folder.title} className="folders folder-contents">
            {folder.projects.map((entry) => (
              <li key={entry.title}>
                <Folder
                  title={entry.title}
                  note={count(entry.items.length, "item")}
                  files={entry.items.map((item) => item.file)}
                  onOpen={() => go(folder, entry)}
                />
              </li>
            ))}
          </ul>
        )}

        {project && (
          <ul className="gallery folder-contents">
            {project.items.map((item) => (
              <li
                key={item.file}
                style={{ "--ratio": item.width / item.height } as CSSProperties}
              >
                <button
                  type="button"
                  aria-label={`View ${item.title} larger`}
                  className="hover-card rounded-lg border bg-muted"
                  onClick={() => {
                    setCurrent(item);
                    viewer.current?.showModal();
                  }}
                >
                  {/* biome-ignore lint/performance/noImgElement: static export */}
                  <img
                    src={asset(`creative/${item.file}-small.webp`)}
                    alt=""
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </button>
                <h4 className="mt-3 font-semibold leading-snug">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.client}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Watch ${item.title}`}
                    className="inline-flex items-center gap-1 py-2 text-sm font-medium text-brand-text underline-offset-4 hover:underline"
                  >
                    Watch video <ArrowUpRightIcon className="size-4" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <dialog
        ref={viewer}
        aria-label={current?.title}
        className="viewer m-0 size-full max-h-none max-w-none bg-transparent p-4 text-white sm:p-6"
        onClick={(event) => {
          if (!(event.target as Element).closest("button, a, img")) {
            viewer.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <div className="flex h-full flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-lg font-semibold">{current.title}</p>
                <p className="text-sm text-white/70">{current.client}</p>
              </div>
              <button
                type="button"
                aria-label="Close"
                className={control}
                onClick={() => viewer.current?.close()}
              >
                <XIcon />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center">
              {/* biome-ignore lint/performance/noImgElement: static export */}
              <img
                key={current.file}
                src={asset(`creative/${current.file}.webp`)}
                alt={`${current.title}, ${current.client}`}
                className="max-h-full max-w-full rounded-md object-contain"
              />
            </div>
            <div className="flex items-center justify-center gap-4">
              {all.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous"
                  className={control}
                  onClick={() => step(-1)}
                >
                  <ChevronLeftIcon />
                </button>
              )}
              {current.link && (
                <Button asChild variant="brand">
                  <a href={current.link} target="_blank" rel="noreferrer">
                    Watch video <ArrowUpRightIcon />
                  </a>
                </Button>
              )}
              {all.length > 1 && (
                <button
                  type="button"
                  aria-label="Next"
                  className={control}
                  onClick={() => step(1)}
                >
                  <ChevronRightIcon />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
