import { ChapterSection } from "@/components/sections/ChapterSection";
import { SkillGroups } from "@/components/ui/SkillGroups";
import { ExperienceList } from "@/components/ui/ExperienceList";
import { experience, getChapter, skillGroups, uiText } from "@/data/content";

export function BuilderSection() {
  return (
    <ChapterSection chapter={getChapter("builder")} layout="wide">
      <SkillGroups groups={skillGroups} />
      <div className="panel mt-6 p-6 sm:p-10 md:mt-8">
        <h3 className="label-mono text-gold">{uiText.sections.process.title}</h3>
        <ExperienceList items={experience} className="mt-8" />
      </div>
    </ChapterSection>
  );
}
