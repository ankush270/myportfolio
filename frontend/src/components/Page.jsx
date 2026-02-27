import { lazy, Suspense } from "react";
import HeroSection from "./HeroSection";

// Lazy-load below-fold sections to speed up initial load
const AboutSection = lazy(() => import("./AboutSection"));
const TechExpertise = lazy(() => import("./TechExpertise"));
const ProjectsSection = lazy(() => import("./ProjectsSection"));
const ConnectSection = lazy(() => import("./ConnectSection"));

function SectionFallback() {
  return <div className="min-h-[200px]" aria-hidden="true" />;
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#1a1208]">
      <HeroSection />
      <Suspense fallback={<SectionFallback />}>
        <AboutSection />
        <TechExpertise />
        <ProjectsSection />
        <ConnectSection />
      </Suspense>
    </div>
  );
}
