import Button from "@/components/Button";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import profile from "@/data/profile";
import projects from "@/data/projects";
import skills from "@/data/skills";

export default function HomePage() {
  const featured = projects.slice(0, 2);

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5">
        <Hero profile={profile} />
      </div>

      <Marquee items={skills.map((skill) => skill.name)} />

      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <Reveal>
          <SectionTitle title="Featured projects" subtitle="A few things I have built." />
          <ul className="grid gap-8 sm:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/projects" variant="outline">
              See all projects
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
