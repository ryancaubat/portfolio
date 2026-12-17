import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SkillBadge from "@/components/SkillBadge";
import TimelineItem from "@/components/TimelineItem";
import education from "@/data/education";
import profile from "@/data/profile";
import skills from "@/data/skills";

export const metadata = {
  title: "About",
  description: "Biography, education, skills, and career goals.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <Reveal>
        <SectionTitle as="h1" title="About me" />
        <div className="max-w-2xl space-y-4 text-lg text-muted">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-20">
        <section>
          <SectionTitle title="Education" />
          <ul className="space-y-6">
            {education.map((item) => (
              <TimelineItem key={item.id} title={item.title} place={item.place} period={item.period} />
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal className="mt-20">
        <section>
          <SectionTitle title="Skills" />
          <ul className="flex flex-wrap gap-3 text-lg">
            {skills.map((skill) => (
              <SkillBadge key={skill.id} name={skill.name} />
            ))}
          </ul>
          {/* Put your resume PDF in the public folder and name it resume.pdf */}
          <div className="mt-8">
            <Button href="/resume.pdf" variant="outline" download>
              Download resume
            </Button>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-20">
        <section>
          <SectionTitle title="Career goals" />
          <ul className="max-w-2xl list-disc space-y-2 pl-6 text-lg text-muted marker:text-accent">
            {profile.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
