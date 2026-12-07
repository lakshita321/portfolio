"use client";

import React from "react";
import { ObservatoryProvider } from "@/context/ObservatoryContext";
import { WebGLCanvasWrapper } from "@/components/three/WebGLCanvasWrapper";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollConstellationRail } from "@/components/ui/ScrollConstellationRail";
import { LoadingCurtain } from "@/components/ui/LoadingCurtain";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ScrollChoreographer } from "@/components/ui/ScrollChoreographer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function PortfolioShell() {
  return (
    <ObservatoryProvider>
      <div className="relative min-h-screen overflow-x-clip">
        {/* Persistent Full-Viewport 3D World & Character */}
        <WebGLCanvasWrapper />

        {/* Entrance Curtain */}
        <LoadingCurtain />

        {/* GSAP Bidirectional Scroll Choreographer */}
        <ScrollChoreographer />

        {/* Floating Navigation & Chapter Constellation Rail */}
        <Navbar />
        <ScrollConstellationRail />

        {/* 7 Scroll-Driven Story Chapters */}
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </main>

        {/* Project Deep-Dive Modal */}
        <ProjectModal />
      </div>
    </ObservatoryProvider>
  );
}
