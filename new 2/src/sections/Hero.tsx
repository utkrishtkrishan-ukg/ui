import { useEffect, useState, useRef } from "react";
import HlsVideo from "@/components/HlsVideo";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";

const ROLES = ["Creative", "Fullstack", "Founder", "Scholar"];
const HLS_SRC = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cycleInterval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);

    return () => clearInterval(cycleInterval);
  }, []);

  useEffect(() => {
    // GSAP Entrance
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
      );

      tl.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
        "-=0.9" // Start slightly before name reveal ends
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden text-text-primary">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <HlsVideo
          src={HLS_SRC}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent pointer-events-none" />
      </div>

      {/* Navbar (fixed at top center) */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-auto">
        <div className="inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 shadow-md shadow-black/10">
          {/* Logo */}
          <div className="relative group flex items-center justify-center w-9 h-9 rounded-full bg-bg/50 cursor-pointer overflow-hidden transform transition-transform hover:scale-110">
            {/* Animated accent gradient border ring via before/after */}
            <div className="absolute inset-0 accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-[1px] bg-bg rounded-full flex items-center justify-center pointer-events-none z-10 transition-colors group-hover:bg-surface">
              <span className="font-display italic text-[13px] text-text-primary leading-none">JA</span>
            </div>
          </div>

          <div className="hidden md:block w-px h-5 bg-stroke mx-3" />

          {/* Links */}
          <div className="flex items-center gap-1 mx-2">
            {["Home", "Work", "Resume"].map((link, i) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
                  i === 0
                    ? "text-text-primary bg-stroke/50"
                    : "text-muted hover:text-text-primary hover:bg-stroke/50"
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="w-px h-5 bg-stroke mx-2" />

          {/* Say Hi Button */}
          <button className="relative group text-xs sm:text-sm rounded-full cursor-pointer overflow-hidden p-[2px]">
            <span className="absolute inset-[-2px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity animate-gradient-shift" />
            <span className="relative flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 bg-surface rounded-full backdrop-blur-md transition-colors text-text-primary group-hover:bg-bg/90">
              Say hi <ArrowUpRight className="w-3.5 h-3.5 text-muted transition-colors group-hover:text-text-primary" />
            </span>
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        {/* Eyebrow */}
        <div className="blur-in opacity-0 text-xs text-muted uppercase tracking-[0.3em] mb-8">
          COLLECTION '26
        </div>

        {/* Name */}
        <h1 className="name-reveal opacity-0 text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Michael Smith
        </h1>

        {/* Role Line */}
        <div className="blur-in opacity-0 text-lg md:text-2xl lg:text-3xl text-text-primary/90 font-light mb-6 flex items-center justify-center gap-[0.3em] flex-wrap">
          <span>A</span>
          <div className="relative inline-block w-[140px] sm:w-[180px] h-[1.3em] overflow-hidden">
            <span
              key={roleIndex} // forces re-render/animation
              className="absolute left-0 right-0 font-display italic text-text-primary animate-role-fade-in text-center"
            >
              {ROLES[roleIndex]}
            </span>
          </div>
          <span>lives in Chicago.</span>
        </div>

        {/* Description */}
        <p className="blur-in opacity-0 text-sm md:text-base text-muted max-w-md mx-auto mb-12">
          Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="blur-in opacity-0 flex flex-col sm:flex-row items-center gap-4">
          <button className="relative group rounded-full text-sm px-7 py-3.5 text-bg bg-text-primary transition-all duration-300 hover:text-text-primary hover:bg-bg hover:scale-105 border-[1px] border-transparent hover:border-transparent overflow-hidden object-cover">
            <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity z-0 animate-gradient-shift" />
            <span className="absolute inset-[1px] bg-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10" />
            <span className="relative z-20 top-[0.5px]">See Works</span>
          </button>
          
          <button className="relative group rounded-full text-sm px-7 py-3.5 bg-bg border-2 border-stroke text-text-primary transition-all duration-300 hover:scale-105 hover:border-transparent overflow-hidden">
             <span className="absolute inset-[-2px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity z-0 animate-gradient-shift" />
             <span className="absolute inset-[2px] bg-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10" />
             <span className="relative z-20 top-[0.5px]">Reach out...</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <span className="text-[10px] text-muted uppercase tracking-[0.2em]">SCROLL</span>
        <div className="w-[1px] h-10 bg-stroke relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[60%] bg-text-primary/70 animate-scroll-down rounded-full" />
        </div>
      </div>
    </section>
  );
}
