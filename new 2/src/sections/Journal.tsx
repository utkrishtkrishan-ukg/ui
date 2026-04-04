import { motion } from "framer-motion";

const ENTRIES = [
  {
    title: "Designing for edge cases in Web3 interfaces",
    date: "Oct 12, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    title: "The role of motion in modern digital experiences",
    date: "Sep 28, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    title: "Minimalism is not dead: A retrospective",
    date: "Aug 15, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1507238692062-710e96414fd7?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    title: "Navigating the complexities of modular design systems",
    date: "Jul 02, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1505664125345-4299b8fbf4cd?auto=format&fit=crop&q=80&w=200&h=200",
  }
];

export default function Journal() {
  return (
    <section className="w-full bg-bg py-16 md:py-24 overflow-hidden text-text-primary">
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
              Journal
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight">
              Recent <span className="font-display italic font-light">thoughts</span>
            </h2>
            <p className="text-sm md:text-base text-muted">
              Writings on design, technology, and the digital landscape.
            </p>
          </div>
          
          <button className="hidden md:inline-flex relative group items-center justify-center rounded-full px-6 py-3 border border-stroke text-sm transition-all hover:border-transparent">
            <span className="absolute inset-[-2px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity z-0 animate-gradient-shift rounded-full" />
            <span className="absolute inset-[1px] bg-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10" />
            <span className="relative z-20 flex items-center top-[0.5px]">
              View all
            </span>
          </button>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-4">
          {ENTRIES.map((entry, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              key={idx}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-4 sm:pr-8 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full overflow-hidden bg-stroke">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                </div>
                <h3 className="text-lg md:text-xl font-medium tracking-tight group-hover:text-text-primary/80 transition-colors">
                  {entry.title}
                </h3>
              </div>
              
              <div className="flex items-center gap-4 text-xs text-muted font-mono uppercase tracking-widest pl-22 sm:pl-0 sm:ml-auto shrink-0">
                <span>{entry.date}</span>
                <span className="w-1 h-1 rounded-full bg-stroke" />
                <span>{entry.readTime}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
