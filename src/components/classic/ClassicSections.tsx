import { ClassicSection } from "@/components/classic/ClassicSection";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { MetricGrid } from "@/components/ui/MetricGrid";
import { SkillGroups } from "@/components/ui/SkillGroups";
import { ExperienceList } from "@/components/ui/ExperienceList";
import { experience, getChapter, skillGroups, uiText } from "@/data/content";

export function ClassicImpact() {
  const chapter = getChapter("impact");
  return (
    <ClassicSection id="impact" number="01" label="Impact" title={chapter.heading} accent={chapter.accent} intro={chapter.intro}>
      <MetricGrid />
    </ClassicSection>
  );
}

export function ClassicSkills() {
  return (
    <ClassicSection id="skills" number="03" label={uiText.sections.services.label} title={uiText.sections.services.title} accent={uiText.sections.services.accent}>
      <SkillGroups groups={skillGroups} />
    </ClassicSection>
  );
}

export function ClassicExperience() {
  return (
    <ClassicSection id="experience" number="04" label={uiText.sections.process.label} title={uiText.sections.process.title} accent={uiText.sections.process.accent}>
      <ExperienceList items={experience} />
    </ClassicSection>
  );
}

export function ClassicContact() {
  const chapter = getChapter("contact");
  return (
    <ClassicSection id="contact" number="05" label="Contact" title={chapter.heading} accent={chapter.accent} intro={chapter.intro}>
      <ContactLinks />
    </ClassicSection>
  );
}
