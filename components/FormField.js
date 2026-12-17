export default function FormField({ label, name, type = "text", value, onChange, error, multiline = false }) {
  const Control = multiline ? "textarea" : "input";

  return (
    <div>
      <label htmlFor={name} className="mb-1 block font-bold">
        {label}
      </label>
      <Control
        id={name}
        name={name}
        type={multiline ? undefined : type}
        rows={multiline ? 5 : undefined}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`w-full border-2 bg-page px-4 py-3 text-ink transition-shadow focus:shadow-[4px_4px_0_var(--accent)] ${
          error ? "border-red-600" : "border-ink"
        }`}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm font-bold text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
