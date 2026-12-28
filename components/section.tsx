import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  intro,
  tinted,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn(tinted && "bg-primary/4")}>
      <div className="max-w-(--breakpoint-xl) mx-auto px-6 py-20 sm:py-24">
        <h2 className="text-center text-4xl sm:text-5xl leading-[1.1] font-semibold tracking-tighter text-balance">
          {title}
        </h2>
        {intro && (
          <p className="mt-5 text-center text-lg text-muted-foreground text-balance">
            {intro}
          </p>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
