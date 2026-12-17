import SkillBadge from "@/components/SkillBadge";

const linkClass =
  "px-1 font-bold underline decoration-accent decoration-4 underline-offset-4 transition-colors hover:bg-accent hover:text-black";

export default function ProjectCard({ project, className = "" }) {
  const { title, description, techStack, github, live } = project;

  return (
    <li
      className={`flex flex-col border-2 border-ink bg-card p-6 transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_var(--accent)] ${className}`}
    >
      <h3 className="font-display text-3xl uppercase">{title}</h3>
      <p className="mt-3 text-muted">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2 text-sm" aria-label="Tech stack">
        {techStack.map((tech) => (
          <SkillBadge key={tech} name={tech} />
        ))}
      </ul>
      <div className="mt-6 flex gap-5">
        <a href={github} target="_blank" rel="noreferrer" className={linkClass}>
          GitHub
        </a>
        {live && (
          <a href={live} target="_blank" rel="noreferrer" className={linkClass}>
            Live demo
          </a>
        )}
      </div>
    </li>
  );
}
