export default function FilterButton({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border-2 border-ink px-5 py-2 font-bold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 ${
        active ? "bg-accent text-black" : "bg-card hover:bg-ink hover:text-page"
      }`}
    >
      {label}
    </button>
  );
}
