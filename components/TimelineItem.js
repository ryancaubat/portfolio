export default function TimelineItem({ title, place, period }) {
  return (
    <li className="border-l-4 border-accent pl-5">
      <p className="font-display text-2xl uppercase">{title}</p>
      <p className="text-muted">{place}</p>
      <p className="font-bold">{period}</p>
    </li>
  );
}
