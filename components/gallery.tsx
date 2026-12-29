"use client";

import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
} from "lucide-react";
import { useRef, useState } from "react";
import type { CreativeFolder, CreativeItem } from "@/content/site";
import { asset } from "@/lib/asset";
import { Folder } from "./folder";
import { Button } from "./ui/button";

const control =
  "flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25";

// Pictures of a similar shape share one frame, so they line up at one size
const shape = ({ width, height }: CreativeItem) => {
  const ratio = width / height;
  return ratio > 1 ? "wide" : ratio < 0.65 ? "tall" : "post";
};

const itemsIn = (folder: CreativeFolder) =>
  folder.sections.flatMap(({ projects }) =>
    projects.flatMap(({ items }) => items),
  );

export function Gallery({ folders }: { folders: CreativeFolder[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<CreativeItem>();
  const [folder, setFolder] = useState<CreativeFolder>();
  const all = folder ? itemsIn(folder) : [];

  const go = (next?: CreativeFolder) => {
    setFolder(next);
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
        aria-label={["Creative folders", folder?.title]
          .filter(Boolean)
          .join(", ")}
        className="outline-none"
      >
        {folder ? (
          <>
            <div className="mb-10 flex items-center gap-3">
              <button
                type="button"
                aria-label="Back to all folders"
                className="flex size-11 shrink-0 items-center justify-center rounded-full border bg-background transition-colors hover:bg-muted"
                onClick={() => go()}
              >
                <ArrowLeftIcon className="size-5" />
              </button>
              <h3 className="text-2xl font-semibold leading-tight tracking-tight">
                {folder.title}
              </h3>
            </div>
            <div className="works space-y-14">
              {folder.sections.map((section) => (
                <div key={section.title ?? folder.title}>
                  {section.title && (
                    <p className="mb-6 text-xl font-semibold tracking-tight">
                      {section.title}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-x-10 gap-y-10">
                    {section.projects.map((project) => (
                      <div key={project.title} className="max-w-full">
                        <h4 className="mb-4 border-t pt-3 font-medium text-brand-text">
                          {project.title}
                        </h4>
                        <ul className="gallery folder-contents">
                          {project.items.map((item) => (
                            <li key={item.file} data-shape={shape(item)}>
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
                                  src={asset(
                                    `creative/${item.file}-small.webp`,
                                  )}
                                  alt=""
                                  width={item.width}
                                  height={item.height}
                                  loading="lazy"
                                  className="size-full object-cover"
                                />
                              </button>
                              <h5 className="mt-2.5 text-sm font-semibold leading-snug">
                                {item.title}
                              </h5>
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
                                  Watch video{" "}
                                  <ArrowUpRightIcon className="size-4" />
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <ul className="folders folder-contents">
            {folders.map((entry) => (
              <li key={entry.title}>
                <Folder
                  title={entry.title}
                  note={`${itemsIn(entry).length} works`}
                  files={entry.sections
                    .flatMap(({ projects }) => projects)
                    .map(({ items }) => items[0].file)}
                  onOpen={() => go(entry)}
                />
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
