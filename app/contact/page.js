import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import profile from "@/data/profile";

export const metadata = {
  title: "Contact",
  description: "Send me a message about internships, projects, or questions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2">
      <Reveal>
        <SectionTitle as="h1" title="Contact me" subtitle="Have an internship, a project, or a question? Send me a message." />
        <a
          href={`mailto:${profile.email}`}
          className="break-all px-1 text-xl font-bold underline decoration-accent decoration-4 underline-offset-4 transition-colors hover:bg-accent hover:text-black"
        >
          {profile.email}
        </a>
      </Reveal>
      <Reveal>
        <ContactForm />
      </Reveal>
    </div>
  );
}
