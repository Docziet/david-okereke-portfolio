import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { usePortfolioStore } from "./hooks/usePortfolioStore";
import type { ProjectCaseStudy, ResearchItem } from "./types/portfolio";
import Navbar, { type AppView } from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ResearchSection from "./components/ResearchSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsEducationSection from "./components/SkillsEducationSection";
import StrategyRoadmapSection from "./components/StrategyRoadmapSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CVStudio from "./components/CVStudio";
import AdminStudio from "./components/AdminStudio";
import AskDavidWidget from "./components/AskDavidWidget";
import RecruiterModal from "./components/RecruiterModal";

export default function App() {
  const store = usePortfolioStore();

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    }
    return "light";
  });

  const [activeView, setActiveView] = useState<AppView>(() => {
    if (typeof window !== "undefined") {
      if (window.location.hash === "#cv") return "cv";
      if (window.location.hash === "#admin") return "admin";
    }
    return "portfolio";
  });

  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [selectedResearch, setSelectedResearch] = useState<ResearchItem | null>(
    null
  );
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [askDavidOpen, setAskDavidOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#admin") {
        setActiveView("admin");
      } else if (window.location.hash === "#cv") {
        setActiveView("cv");
      }
    };
    const handleKeyShortcut = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setActiveView((prev) => {
          const next = prev === "admin" ? "portfolio" : "admin";
          window.history.replaceState(null, "", next === "admin" ? "#admin" : "#top");
          return next;
        });
      }
    };
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("keydown", handleKeyShortcut);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("keydown", handleKeyShortcut);
    };
  }, []);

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
    if (view === "admin") {
      window.history.replaceState(null, "", "#admin");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (window.location.hash === "#cv" || window.location.hash === "#admin") {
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

  const handleOpenProjectFromModal = (project: ProjectCaseStudy) => {
    setActiveView("portfolio");
    setSelectedProject(project);
  };

  const handleOpenResearchFromModal = (item: ResearchItem) => {
    setActiveView("portfolio");
    setSelectedResearch(item);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090B0E] text-[#111315] dark:text-[#E5E7EB] transition-colors duration-200">
        <Toaster position="bottom-right" />
        <Navbar
          activeView={activeView}
          onNavigateView={handleNavigateView}
        />

        {activeView === "cv" ? (
          <main>
            <CVStudio
              projects={store.publicProjects}
              certifications={store.publicCertifications}
              onBackToPortfolio={() => handleNavigateView("portfolio", "top")}
            />
          </main>
        ) : activeView === "admin" ? (
          <main>
            <AdminStudio
              user={store.user}
              isAdmin={store.isAdmin}
              firestoreOnline={store.firestoreOnline}
              allProjects={store.allProjects}
              allResearch={store.allResearch}
              allCertifications={store.allCertifications}
              allInsights={store.allInsights}
              editableProfile={store.editableProfile}
              onSignIn={store.signInAdmin}
              onSignOut={store.signOutAdmin}
              getAdminIdToken={store.getAdminIdToken}
              onSaveProject={store.saveProject}
              onDeleteProject={store.deleteProject}
              onSaveResearch={store.saveResearch}
              onDeleteResearch={store.deleteResearch}
              onSaveCertification={store.saveCertification}
              onDeleteCertification={store.deleteCertification}
              onSaveProfile={store.saveProfile}
              onSaveInsight={store.saveInsight}
              onDeleteInsight={store.deleteInsight}
              onSeedCatalog={store.seedCatalogToFirestore}
              onBackToPortfolio={() => handleNavigateView("portfolio", "top")}
            />
          </main>
        ) : (
          <main>
            <Hero
              theme={theme}
              profileData={store.editableProfile}
              onToggleTheme={toggleTheme}
              onOpenCV={() => handleNavigateView("cv")}
              onOpenRecruiter={() => setRecruiterOpen(true)}
              onOpenAskDavid={() => setAskDavidOpen(true)}
            />
            <AboutSection profileData={store.editableProfile} />
            <ProjectsSection
              projects={store.publicProjects}
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
              isAdmin={store.isAdmin}
            />
            <ResearchSection
              researchItems={store.publicResearch}
              insights={store.publicInsights}
              selectedResearch={selectedResearch}
              onSelectResearch={setSelectedResearch}
            />
            <ExperienceSection />
            <SkillsEducationSection certifications={store.publicCertifications} />
            <StrategyRoadmapSection />
            <ContactSection onOpenCV={() => handleNavigateView("cv")} />
          </main>
        )}

        <Footer
          onOpenCV={() => handleNavigateView("cv")}
          onOpenAdmin={() => handleNavigateView("admin")}
        />

        <RecruiterModal
          open={recruiterOpen}
          onClose={() => setRecruiterOpen(false)}
          profileData={store.editableProfile}
          publicProjects={store.publicProjects}
          onOpenCV={() => handleNavigateView("cv")}
          onOpenProject={handleOpenProjectFromModal}
        />

        {activeView !== "admin" && (
          <AskDavidWidget
            open={askDavidOpen}
            onOpen={() => setAskDavidOpen(true)}
            onClose={() => setAskDavidOpen(false)}
            profileData={store.editableProfile}
            publicProjects={store.publicProjects}
            publicResearch={store.publicResearch}
            onSelectProject={handleOpenProjectFromModal}
            onSelectResearch={handleOpenResearchFromModal}
          />
        )}
      </div>
    </MotionConfig>
  );
}
