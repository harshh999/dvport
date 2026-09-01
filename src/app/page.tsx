import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import SkillsPreview from "@/components/home/SkillsPreview";

export default function HomePage() {
  return (
    <main className="bg-[#FBFBFA]">
      <Hero />
      <AboutPreview />
      <ProjectsShowcase />
      <SkillsPreview />
    </main>
  );
}
