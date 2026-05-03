"use client";

import dynamic from "next/dynamic";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

const LoadingScreen = dynamic(
  () => import("@/components/ui/LoadingScreen"),
  { ssr: false }
);

const Cursor = dynamic(
  () => import("@/components/layout/Cursor"),
  { ssr: false }
);

export default function Home() {
  return (
    <SmoothScrollProvider>
      <LoadingScreen />
      <Cursor />

      {/* Grain texture overlay */}
      <div className="grain-overlay" />
      {/* Vignette overlay */}
      <div className="vignette" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
