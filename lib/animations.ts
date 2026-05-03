import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const fadeUp = (el: Element, delay = 0) =>
  gsap.fromTo(
    el,
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    }
  );

export const clipReveal = (el: Element) =>
  gsap.fromTo(
    el,
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    }
  );

export const staggerFadeUp = (els: Element[], stagger = 0.15) =>
  gsap.fromTo(
    els,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      stagger,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: {
        trigger: els[0],
        start: "top 85%",
        toggleActions: "play none none none",
      },
    }
  );

export const goldLineReveal = (el: Element) =>
  gsap.fromTo(
    el,
    { width: "0px" },
    {
      width: "120px",
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none none",
      },
    }
  );

export { gsap, ScrollTrigger };
