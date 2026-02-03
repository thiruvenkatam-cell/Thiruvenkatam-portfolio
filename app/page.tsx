import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { AboutBento } from "@/components/about-bento";
import { FounderStory } from "@/components/founder-story";
import { Expertise } from "@/components/expertise";
import { FeaturedProjects } from "@/components/featured-projects";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main className="min-h-screen text-primary-text selection:bg-accent-primary/30">
      <Navbar />
      <Hero />
      <AboutBento />
      <FounderStory />
      <Expertise />
      <FeaturedProjects />
      <Contact />

      <footer className="py-8 text-center text-secondary-text text-sm">
        <p>© {new Date().getFullYear()} Thiruvenkatam.V. All rights reserved.</p>
        <p className="mt-2 text-xs opacity-50">Designed & Built with Next.js & Tailwind</p>
      </footer>
    </main>
  );
}
