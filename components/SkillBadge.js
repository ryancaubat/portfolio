export default function SkillBadge({ name }) {
  return (
    <li className="border-2 border-ink bg-card px-4 py-2 font-bold transition-all duration-150 hover:-translate-y-1 hover:bg-accent hover:text-black">
      {name}
    </li>
  );
}
