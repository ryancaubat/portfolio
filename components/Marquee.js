export default function Marquee({ items }) {
  // The list is shown twice so the loop has no gap.
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden border-y-2 border-ink bg-accent py-3 text-black" aria-hidden="true">
      <div className="flex w-max animate-marquee whitespace-nowrap font-display text-3xl uppercase sm:text-5xl">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 pr-8">
            {item}
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
