import {
  AwardIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  type LucideIcon,
  UsersIcon,
} from "lucide-react";
import { type Entry, site } from "@/content/site";
import { Section } from "./section";

function Timeline({
  title,
  icon: Icon,
  entries,
}: {
  title: string;
  icon: LucideIcon;
  entries: Entry[];
}) {
  return (
    <div className="rounded-lg border bg-muted p-1">
      <div className="h-full rounded-md border bg-card p-6 sm:p-8">
        <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
          <Icon className="size-6 stroke-[1.75px] text-brand-text" /> {title}
        </h3>
        <ol className="mt-7 ml-1.5 border-l">
          {entries.map((entry, index) => (
            <li
              key={`${entry.role}-${index}`}
              className="relative pl-7 pb-8 last:pb-0"
            >
              <span className="absolute -left-[6.5px] top-2 size-3 rounded-full bg-brand ring-4 ring-card" />
              <h4 className="text-lg font-semibold">{entry.role}</h4>
              <p className="font-medium">{entry.place}</p>
              <p className="text-sm text-muted-foreground">{entry.period}</p>
              <p className="mt-2 text-muted-foreground">{entry.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      intro="A short version of my CV. The full one is in the download."
      tinted
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Timeline
          title="Work experience"
          icon={BriefcaseIcon}
          entries={site.work}
        />
        <Timeline
          title="Organizational experience"
          icon={UsersIcon}
          entries={site.organizations}
        />
      </div>

      <div className="mt-4 rounded-lg border bg-muted p-1">
        <div className="rounded-md border bg-card p-6 sm:p-8">
          <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
            <CalendarDaysIcon className="size-6 stroke-[1.75px] text-brand-text" />
            Event committees
          </h3>
          <ul className="mt-6 grid gap-8 lg:grid-cols-3">
            {site.committees.map((entry) => (
              <li key={entry.place}>
                <h4 className="text-lg font-semibold">{entry.place}</h4>
                <p className="font-medium text-balance">{entry.role}</p>
                <p className="text-sm text-muted-foreground">{entry.period}</p>
                <p className="mt-2 text-muted-foreground">{entry.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {site.certificates.length > 0 && (
        <div className="mt-4 rounded-lg border bg-muted p-1">
          <div className="rounded-md border bg-card p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
              <AwardIcon className="size-6 stroke-[1.75px] text-brand-text" />
              Certificates
            </h3>
            <ul className="mt-4 divide-y">
              {site.certificates.map((item, index) => (
                <li
                  key={`${item.title}-${index}`}
                  className="py-4 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="text-lg font-medium sm:flex-1">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-4 decoration-brand-text"
                      >
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </span>
                  <span className="text-muted-foreground sm:flex-1">
                    {item.issuer}
                  </span>
                  <span className="text-muted-foreground">{item.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Section>
  );
}
