export default function SectionTitle({ title, subtitle, as: Tag = "h2" }) {
  return (
    <div className="mb-10">
      <Tag className="font-display text-5xl uppercase leading-none sm:text-7xl">{title}</Tag>
      <div className="mt-4 h-2 w-24 bg-accent" />
      {subtitle && <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>}
    </div>
  );
}
