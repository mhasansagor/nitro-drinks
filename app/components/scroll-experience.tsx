"use client";

import { useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ScrollExperienceProps = {
  children: ReactNode;
};

const navigationProgress: Record<string, number> = {
  "#home": 0,
  "#contact": 0,
  "#about": 0.4,
  "#shop": 0.9,
  "#gallery": 0.9,
  "#tutorial": 0.995,
};

export default function ScrollExperience({ children }: ScrollExperienceProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = stage.querySelector<HTMLElement>(".hero");
    const story = stage.querySelector<HTMLElement>(".story");
    const gallery = stage.querySelector<HTMLElement>(".gallery");
    const outro = stage.querySelector<HTMLElement>(".outro");
    const header = stage.querySelector<HTMLElement>(".site-header");
    const can = stage.querySelector<HTMLElement>(".experience-can");
    const storyImage = stage.querySelector<HTMLElement>(".story-image");
    const storyTitle = stage.querySelector<HTMLElement>(".story-title");
    const products = stage.querySelectorAll<HTMLElement>(".product");
    const greenSlot = stage.querySelector<HTMLElement>(".product-green");

    if (!hero || !story || !gallery || !outro || !header || !can || !storyImage || !storyTitle) return;

    // Size the can from the viewport instead of hard-coded scales, so it matches the prototype:
    // hero ≈ 47% of the viewport width, story ≈ 77%, and never taller than the screen allows.
    // `can.offsetHeight` is the can's long side (it ignores the rotate/scale transforms).
    const isMobile = () => window.innerWidth < 768;
    const scaleForLength = (vwShare: number, maxDiameterVh: number) => () => {
      const length = can.offsetHeight;
      const diameter = can.offsetWidth;
      const byWidth = (window.innerWidth * vwShare) / length;
      const byHeight = (window.innerHeight * maxDiameterVh) / diameter;
      return Math.min(byWidth, byHeight);
    };
    const heroScale = () => (isMobile() ? 0.92 : scaleForLength(0.466, 0.36)());
    const storyScale = () => (isMobile() ? 1.32 : scaleForLength(0.77, 0.56)());
    const swingScale = () => (isMobile() ? 1.12 : storyScale() * 0.72);

    // Land the traveling can exactly on the (hidden) green card of the gallery grid, so it stands
    // above its own label instead of covering it. offsetLeft/Top ignore GSAP's transforms, and the
    // grid sits at the stage origin, so these are stage-relative positions.
    const landing = {
      x: () => (greenSlot ? greenSlot.offsetLeft + greenSlot.offsetWidth / 2 - stage.offsetWidth / 2 : 0),
      y: () => (greenSlot ? greenSlot.offsetTop + greenSlot.offsetHeight / 2 - stage.offsetHeight / 2 : 0),
      scale: () =>
        greenSlot
          ? Math.min(greenSlot.offsetHeight / can.offsetHeight, greenSlot.offsetWidth / can.offsetWidth)
          : 1,
    };

    const context = gsap.context(() => {
      gsap.set(hero, { autoAlpha: 1, yPercent: 0 });
      gsap.set(story, { autoAlpha: 0, yPercent: 2 });
      gsap.set(gallery, { autoAlpha: 0 });
      gsap.set(outro, { autoAlpha: 0, yPercent: 2 });
      gsap.set(header, { autoAlpha: 1 });
      gsap.set(storyImage, { xPercent: -5, autoAlpha: 0.8 });
      gsap.set(storyTitle, { x: 26, autoAlpha: 0 });
      gsap.set(products, { y: 66, autoAlpha: 0 });
      gsap.set(can, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        rotation: 90,
        scale: heroScale,
        transformOrigin: "50% 50%",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "nitro-experience",
          trigger: root,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.8)}`,
          pin: stage,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .addLabel("hero", 0)
        .to(hero, { autoAlpha: 0, duration: 0.17 }, 0.15)
        .to(story, { autoAlpha: 1, yPercent: 0, duration: 0.19 }, 0.15)
        .to(storyImage, { xPercent: 0, autoAlpha: 1, duration: 0.2 }, 0.15)
        .to(storyTitle, { x: 0, autoAlpha: 1, duration: 0.2 }, 0.15)
        .fromTo(
          can,
          { scale: heroScale },
          {
            x: "-1vw",
            y: "5vh",
            scale: storyScale,
            duration: 0.22,
          },
          0.15,
        )
        .addLabel("story", 0.38)
        .to(story, { autoAlpha: 0, duration: 0.2 }, 0.62)
        .to(storyTitle, { autoAlpha: 0, duration: 0.2 }, 0.62)
        .to(gallery, { autoAlpha: 1, duration: 0.2 }, 0.61)
        .to(products, { y: 0, autoAlpha: 1, duration: 0.14, stagger: 0.025 }, 0.65)
        .to(
          can,
          {
            x: "0.5vw",
            y: "-1.5vh",
            rotation: 46,
            scale: swingScale,
            duration: 0.14,
          },
          0.58,
        )
        .to(can, { x: landing.x, y: landing.y, rotation: 0, scale: landing.scale, duration: 0.16 }, 0.72)
        .addLabel("gallery", 0.88)
        .to(gallery, { autoAlpha: 0, duration: 0.07 }, 0.93)
        .to(outro, { autoAlpha: 1, yPercent: 0, duration: 0.07 }, 0.93)
        .to(header, { autoAlpha: 0, duration: 0.06 }, 0.94)
        .to(can, { autoAlpha: 0, duration: 0.06 }, 0.94)
        .addLabel("tutorial", 0.99)
        .to({}, { duration: 0.01 });

      timelineRef.current = timeline;
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, stage);

    return () => {
      timelineRef.current = null;
      context.revert();
    };
  }, []);

  function handleNavigation(event: MouseEvent<HTMLElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
    const href = link?.getAttribute("href");
    if (!href || !(href in navigationProgress)) return;

    const trigger = timelineRef.current?.scrollTrigger;
    if (!trigger) return;

    event.preventDefault();
    const progress = navigationProgress[href];
    const top = trigger.start + (trigger.end - trigger.start) * progress;
    window.history.replaceState(null, "", href);
    window.scrollTo({
      top,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <main className="experience-root" ref={rootRef} onClick={handleNavigation}>
      <div className="experience-stage" ref={stageRef}>
        {children}
      </div>
    </main>
  );
}
