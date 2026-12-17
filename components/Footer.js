export default function Footer({ name, socials }) {
  return (
    <footer className="border-t-2 border-ink bg-ink py-8 text-page">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p>© 2026 {name}. Built with Next.js and Tailwind CSS.</p>
        <ul className="flex gap-4">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="px-2 py-1 font-bold underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:bg-accent hover:text-black"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
