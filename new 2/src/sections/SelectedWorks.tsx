import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    title: "Automotive Motion",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80",
    colSpan: "md:col-span-7",
  },
  {
    title: "Urban Architecture",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80",
    colSpan: "md:col-span-5",
  },
  {
    title: "Human Perspective",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80",
    colSpan: "md:col-span-5",
  },
  {
    title: "Brand Identity",
    image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&q=80",
    colSpan: "md:col-span-7",
  },
];

export default function SelectedWorks() {
  return (
    <section id="work" className="w-full bg-bg py-12 md:py-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div className="flex flex-col gap-4 max-w-lg">
            <div className="flex items-center gap-3 text-xs text-muted uppercase tracking-[0.3em]">
              <span className="w-8 h-px bg-stroke block" />
              Selected Work
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary tracking-tight">
              Featured <span className="font-display italic font-light">projects</span>
            </h2>
            <p className="text-sm md:text-base text-muted">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>
          
          <button className="hidden md:inline-flex relative group items-center gap-2 rounded-full px-6 py-3 border border-stroke text-sm text-text-primary hover:border-transparent transition-all">
            <span className="absolute inset-[-2px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity z-0 animate-gradient-shift rounded-full" />
            <span className="absolute inset-[1px] bg-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10" />
            <span className="relative z-20 flex items-center gap-2 top-[0.5px]">
              View all work <ArrowRight className="w-4 h-4 ml-1" />
            </span>
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-3xl bg-surface border border-stroke aspect-[4/3] md:aspect-auto ${project.colSpan} md:min-h-[400px] lg:min-h-[480px] cursor-pointer`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[0.25,0.1,0.25,1] group-hover:scale-105"
              />
              
              {/* Halftone Overlay */}
              <div 
                className="absolute inset-0 opacity-20 mix-blend-multiply z-10"
                style={{
                  background: "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px"
                }}
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 backdrop-blur-lg transition-all duration-500 ease-out group-hover:opacity-100 z-20 flex items-center justify-center pointer-events-none">
                
                {/* Hover Label */}
                <div className="relative overflow-hidden rounded-full p-[2px] scale-90 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <span className="absolute inset-0 accent-gradient animate-gradient-shift" />
                  <div className="relative bg-white text-black px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                    View &mdash; <span className="font-display italic text-lg ml-1">{project.title}</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
