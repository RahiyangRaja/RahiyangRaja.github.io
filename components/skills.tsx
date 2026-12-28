import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" title="Skills" tinted>
      <ul className="mx-auto w-fit max-w-4xl flex flex-wrap justify-center gap-1 rounded-lg border border-dashed border-brand-text/40 bg-primary/5 p-1">
        {site.skills.map((skill) => (
          <li
            key={skill.name}
            className="group grow bg-background border border-dashed rounded-md px-6 py-5 flex items-center justify-center gap-3 text-xl font-semibold tracking-tight"
          >
            {skill.logo && (
              // biome-ignore lint/performance/noImgElement: static export
              <img
                src={asset(skill.logo)}
                alt=""
                className="size-8 object-contain motion-safe:transition-transform duration-300 motion-safe:group-hover:scale-125"
              />
            )}
            {skill.name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
