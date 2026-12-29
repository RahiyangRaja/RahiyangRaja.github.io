import { site } from "@/content/site";
import { Gallery } from "./gallery";
import { Section } from "./section";

export function Creative() {
  return (
    <Section
      id="creative"
      title="Creative Projects"
      intro="The design and video side of my work, sorted by type and project. Open a folder to look inside."
    >
      <Gallery folders={site.creativeProjects} />
    </Section>
  );
}
