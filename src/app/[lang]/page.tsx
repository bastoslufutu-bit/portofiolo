import { Preloader } from "@/components/preloader";
import { Navbar } from "@/components/navbar";
import { CursorBadge } from "@/components/cursor";
import { Hero } from "@/components/hero";
import { TechMarquee } from "@/components/tech-marquee";
import { Projects } from "@/components/projects";
import { Showreel } from "@/components/showreel";
import { Services } from "@/components/services";
import { Experience } from "@/components/experience";
import { Challenge } from "@/components/challenge";
import { Booking } from "@/components/booking";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { LocaleProvider } from "@/i18n/locale-context";
import { isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <LocaleProvider locale={lang}>
    <div className="grain relative isolate min-h-screen overflow-x-clip bg-[#b9b9b9]">
      {/* Background gradient */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#d9d9d9,#a9a9a9)]"
      />

      {/* Preloader */}
      <Preloader />

      {/* Custom cursor badge */}
      <CursorBadge />

      <main>
        {/* Hero Section */}
        <section id="top" className="relative px-3 pt-3 md:px-6 md:pt-6">
          <div className="frame relative mx-auto flex min-h-[calc(100svh-24px)] max-w-[1440px] flex-col overflow-hidden bg-paper md:min-h-[calc(100svh-48px)]">
            <Navbar />
            <Hero />
          </div>
        </section>

        {/* Tech Marquee */}
        <TechMarquee />

        {/* Projects */}
        <Projects />

        {/* Showreel */}
        <Showreel />

        {/* Services */}
        <Services />

        {/* Experience */}
        <Experience />

        {/* Challenge */}
        <Challenge />

        {/* Booking */}
        <Booking />

        {/* Contact */}
        <Contact />

        {/* Footer */}
        <Footer />
      </main>
    </div>
    </LocaleProvider>
  );
}
