import { Anton, DM_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import navLinks from "@/data/navLinks";
import profile from "@/data/profile";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });

export const metadata = {
  title: {
    default: `${profile.name} | Portfolio`,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`dark ${anton.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-page text-ink antialiased">
        <ThemeProvider>
          <Navbar name={profile.name} links={navLinks} />
          <main className="flex-1">{children}</main>
          <Footer name={profile.name} socials={profile.socials} />
        </ThemeProvider>
      </body>
    </html>
  );
}
