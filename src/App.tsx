import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import Navbar, { type AppView } from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsEducationSection from "./components/SkillsEducationSection";
import StrategyRoadmapSection from "./components/StrategyRoadmapSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CVStudio from "./components/CVStudio";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    }
    return "light";
  });

  const [activeView, setActiveView] = useState<AppView>(() => {
    if (typeof window !== "undefined" && window.location.hash === "#cv") {
      return "cv";
    }
    return "portfolio";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleNavigateView = (view: AppView, sectionId?: string) => {
    setActiveView(view);
    if (view === "cv") {
      window.history.replaceState(null, "", "#cv");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (window.location.hash === "#cv") {
      window.history.replaceState(null, "", "#top");
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 60);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090B0E] text-[#111315] dark:text-[#E5E7EB] transition-colors duration-200">
        <Toaster position="bottom-right" />
        <Navbar activeView={activeView} onNavigateView={handleNavigateView} />

        {activeView === "cv" ? (
          <main>
            <CVStudio onBackToPortfolio={() => handleNavigateView("portfolio", "top")} />
          </main>
        ) : (
          <main>
            <Hero
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenCV={() => handleNavigateView("cv")}
            />
            <AboutSection />
            <ProjectsSection />
            <ExperienceSection />
            <SkillsEducationSection />
            <StrategyRoadmapSection />
            <ContactSection onOpenCV={() => handleNavigateView("cv")} />
          </main>
        )}

        <Footer onOpenCV={() => handleNavigateView("cv")} />
      </div>
    </MotionConfig>
  );
}
