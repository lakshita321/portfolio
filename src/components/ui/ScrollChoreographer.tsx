"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useObservatory } from "@/context/ObservatoryContext";
import { SECTION_CHOREOGRAPHY, SectionId } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function ScrollChoreographer() {
  const { reducedMotion, setActiveSection, scrollProgressRef, scrollVelocityRef } =
    useObservatory();

  useEffect(() => {
    let lastProgress = 0;

    const ctx = gsap.context(() => {
      // Master page scroll progress & velocity tracker for 3D camera + character + hair physics
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const delta = self.progress - lastProgress;
          lastProgress = self.progress;
          scrollVelocityRef.current = THREE_CLAMP(delta * 120, -2.5, 2.5);
        },
      });

      // Individual section activation triggers (bidirectional forward & reverse scroll!)
      SECTION_CHOREOGRAPHY.forEach((sec) => {
        const el = document.getElementById(`section-${sec.id}`);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => setActiveSection(sec.id as SectionId),
          onEnterBack: () => setActiveSection(sec.id as SectionId),
        });

        // Reversible GSAP scrubbed parallax reveal per section if full motion is active (skip Hero initial fold)
        if (!reducedMotion && sec.id !== "hero") {
          const reveals = el.querySelectorAll<HTMLElement>("[data-gsap-reveal]");
          if (reveals.length > 0) {
            gsap.fromTo(
              reveals,
              { y: 22, opacity: 0.25 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.07,
                duration: 0.75,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  end: "top 55%",
                  scrub: 0.45,
                },
              }
            );
          }

          // Subtle background watermark parallax
          const watermarks = el.querySelectorAll<HTMLElement>("[data-gsap-parallax]");
          watermarks.forEach((wm) => {
            gsap.fromTo(
              wm,
              { y: 40 },
              {
                y: -45,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          });
        }
      });

      // Experience vertical astrolabe SVG filament draw-down scrubbed bidirectionally
      const expSpine = document.getElementById("experience-spine-line");
      if (expSpine && !reducedMotion) {
        gsap.fromTo(
          expSpine,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: "#section-experience",
              start: "top 65%",
              end: "bottom 55%",
              scrub: 0.5,
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, setActiveSection, scrollProgressRef, scrollVelocityRef]);

  return null;
}

function THREE_CLAMP(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}
