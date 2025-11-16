import { HeroSection } from "../components/hero-section";
import { FeatureGrid } from "../components/feature-grid";
import { JobExplorer } from "../components/job-explorer";
import { ImpactMetrics } from "../components/impact-metrics";
import { PrepPipeline } from "../components/prep-pipeline";
import { Testimonials } from "../components/testimonials";
import { ContactCTA } from "../components/contact-cta";
import { Footer } from "../components/footer";

export default function Home() {
  return (
    <main className="relative">
      <div className="absolute inset-0 -z-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,116,144,0.12),_transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(99,102,241,0.12),_transparent_55%)]" />
      </div>
      <div className="mx-auto flex min-h-screen max-w-[1200px] flex-col gap-8 pb-24 pt-10 sm:pt-12">
        <NavBar />
        <HeroSection />
        <ImpactMetrics />
        <FeatureGrid />
        <JobExplorer />
        <PrepPipeline />
        <Testimonials />
        <ContactCTA />
        <Footer />
      </div>
    </main>
  );
}

function NavBar() {
  return (
    <header className="sticky top-6 z-20 mx-4 rounded-full border border-white/10 bg-white/10 px-6 py-3 backdrop-blur-2xl sm:mx-8">
      <div className="flex items-center justify-between">
        <a href="#" className="text-sm font-semibold text-white">
          Rojgar AI
        </a>
        <nav className="hidden items-center gap-6 text-sm text-indigo-100/80 sm:flex">
          <a href="#discover" className="hover:text-white">
            Discover
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
          <a href="mailto:theutkrishti@gmail.com" className="hover:text-white">
            Partner
          </a>
        </nav>
        <a
          href="mailto:theutkrishti@gmail.com?subject=Enquire%20about%20Rojgar%20AI"
          className="sparkle hidden rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-indigo-500/50 sm:inline-flex"
        >
          Start
        </a>
      </div>
    </header>
  );
}
