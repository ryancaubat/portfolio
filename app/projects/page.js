import ProjectList from "@/components/ProjectList";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import projects from "@/data/projects";

export const metadata = {
  title: "Projects",
  description: "Projects I built, with the tech stack and links to the code.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <Reveal>
        <SectionTitle as="h1" title="Projects" subtitle="Filter by category to find what you are looking for." />
      </Reveal>
      <ProjectList projects={projects} />
    </div>
  );
}
