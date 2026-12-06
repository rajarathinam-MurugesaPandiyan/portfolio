import { useEffect } from "react";
import "./App.css";
import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { Services } from "./components/Services/Services";
import { TechStack } from "./components/TechStack/TechStack";
import { HireMe } from "./components/HireMe/HireMe";
import { Experience } from "./components/Experience/Experience";
import { Portfolio } from "./components/Portfolio/Portfolio";
import { Footer } from "./components/Footer/Footer";
import {
  getSectionIdFromPath,
  navigateToSection,
  normalizePathname,
} from "./navigation";

function App() {
  useEffect(() => {
    const syncFromPath = () => {
      const normalized = normalizePathname(window.location.pathname);
      if (window.location.pathname !== normalized) {
        try {
          window.history.replaceState(null, "", normalized);
        } catch {
          // Ignore history errors
        }
      }
      const targetId = getSectionIdFromPath(normalized);
      if (targetId && targetId !== "home") {
        requestAnimationFrame(() => navigateToSection(targetId, false));
      }
    };

    syncFromPath();
    window.addEventListener("popstate", syncFromPath);
    return () => window.removeEventListener("popstate", syncFromPath);
  }, []);

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <TechStack />
        <HireMe />
        <Experience />
        <Portfolio />
      </main>
      <Footer />
    </>
  );
}

export default App;
