import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { ContactSection } from "./components/ContactSection";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Optimize animations with reduced frequency and better performance
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -10% 0px", // Trigger animations earlier for smoother experience
      },
    );

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => observer.observe(section));

    // Reduced frequency energy effects for better performance
    const createEnergyBurst = () => {
      const burst = document.createElement("div");
      burst.className =
        "fixed w-2 h-2 bg-accent/60 rounded-full pointer-events-none z-0";
      burst.style.left =
        Math.random() * window.innerWidth + "px";
      burst.style.top =
        Math.random() * window.innerHeight + "px";
      burst.style.animation =
        "energyBurst 1.5s ease-out forwards";
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 1500);
    };

    // Less frequent energy bursts for better performance
    const energyInterval = setInterval(createEnergyBurst, 5000);

    // Optimized energy burst animation
    const style = document.createElement("style");
    style.textContent = `
      @keyframes energyBurst {
        0% {
          transform: scale(0);
          opacity: 1;
        }
        50% {
          transform: scale(8);
          opacity: 0.4;
        }
        100% {
          transform: scale(15);
          opacity: 0;
        }
      }
      
      .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      observer.disconnect();
      clearInterval(energyInterval);
      style.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
      <Navigation />

      <main className="relative z-10">
        <div id="home">
          <HeroSection />
        </div>

        <div className="section-marvel-red">
          <AboutSection />
        </div>

        <div className="section-marvel-blue">
          <SkillsSection />
        </div>

        <div className="section-marvel-red">
          <ProjectsSection />
        </div>

        <div className="section-marvel-blue">
          <ExperienceSection />
        </div>

        <div className="section-marvel-red">
          <CertificationsSection />
        </div>

        <div className="bg-gradient-to-b from-background via-card to-black">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}