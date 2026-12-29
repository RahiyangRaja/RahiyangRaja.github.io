import { site } from "@/content/site";
import { Gallery } from "./gallery";
import { Section } from "./section";

export function Creative() {
  return (
    <Section
      id="creative"
      title="Creative Projects"
      intro="The design and video side of my work. Select a picture to see it larger."
    >
      <Gallery groups={site.creativeProjects} />
    </Section>
  );
}
