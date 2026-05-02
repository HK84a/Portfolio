import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BlogsSection } from "@/components/BlogsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen relative">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <BlogsSection />
      <ContactSection />
    </main>
  );
}
