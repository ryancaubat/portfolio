import Image from "next/image";
import Button from "@/components/Button";
import TypingText from "@/components/TypingText";

// Written out in full so Tailwind can find them. Each word of the name slams in a bit later.
const wordDelays = [
  "[animation-delay:0ms]",
  "[animation-delay:150ms]",
  "[animation-delay:300ms]",
  "[animation-delay:450ms]",
];

export default function Hero({ profile }) {
  return (
    <section className="grid items-center gap-14 py-12 md:grid-cols-[1.4fr_1fr] md:py-20">
      <div>
        <p className="text-xl text-muted">
          Hi, I am a <TypingText words={profile.roles} />
        </p>
        <h1 className="mt-4 font-display text-[clamp(4rem,13vw,9.5rem)] uppercase leading-[0.9]">
          {profile.name.split(" ").map((word, index) => (
            <span
              key={`${word}-${index}`}
              className={`mr-[0.25em] inline-block animate-punch ${wordDelays[index] ?? ""}`}
            >
              {word}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-xl animate-punch text-xl text-muted [animation-delay:550ms]">
          {profile.tagline}
        </p>
        <div className="mt-9 flex animate-punch flex-wrap gap-4 [animation-delay:700ms]">
          <Button href="/projects">View my projects</Button>
          <Button href="/contact" variant="outline">
            Contact me
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm animate-punch [animation-delay:300ms]">
        <div className="absolute -bottom-4 -right-4 h-full w-full bg-accent" aria-hidden="true" />
        <Image
          src={profile.avatar}
          alt={`Portrait of ${profile.name}`}
          width={480}
          height={600}
          priority
          className="relative aspect-[4/5] w-full border-2 border-ink object-cover object-top transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-1"
        />
        {profile.status && (
          <p className="absolute -left-3 top-8 -rotate-6 border-2 border-ink bg-card px-3 py-1 font-bold">
            {profile.status}
          </p>
        )}
      </div>
    </section>
  );
}
