import { Scene } from "@/components/canvas/Scene";
import { HeroSection } from "@/components/sections/HeroSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { TerminalContactSection } from "@/components/sections/TerminalContactSection";
import { OutroSection } from "@/components/sections/OutroSection";

export default function Home() {
  return (
    <main className="relative w-full h-full min-h-[100vh] bg-background text-foreground selection:bg-accent/30 selection:text-white overflow-hidden xs:overflow-auto">
      {/* Global 3D Background */}
      <Scene />

      {/* Foreground Content Wrapper */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Section 1: Hero */}
        <HeroSection />
        
        {/* Section 2: Identity */}
        <IdentitySection />
        
        {/* Section 3: Skills */}
        <SkillsSection />
        
        {/* Section 4: Projects (Horizontal GSAP) */}
        <ProjectsSection />
        
        {/* Section 5: Experience */}
        <ExperienceSection />
        
        {/* Section 6: Education */}
        <EducationSection />
        
        {/* Section 7: Vision */}
        <VisionSection />
        
        {/* Section 8: Terminal Contact */}
        <TerminalContactSection />
        
        {/* Section 9: Outro */}
        <OutroSection />
      </div>
    </main>
  );
}
