import { site } from "@/content/site";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" title="Skills" tinted>
      <ul className="mx-auto w-fit max-w-full flex flex-wrap justify-center gap-1 rounded-lg border border-dashed border-brand-text/40 bg-primary/5 p-1">
        {site.skills.map((skill) => (
          <li
            key={skill}
            className="grow bg-background border border-dashed rounded-md px-7 py-5 text-center text-xl font-semibold tracking-tight"
          >
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  );
}
