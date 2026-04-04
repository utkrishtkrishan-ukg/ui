import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Search, 
  Box, 
  BarChart3, 
  MessageSquare, 
  Twitter, 
  Facebook, 
  Instagram, 
  Youtube, 
  Send 
} from "lucide-react";

const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full"
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: Math.random() * 0.5 + 0.2
          }}
          animate={{ 
            y: [null, Math.random() * -100 - 50 + "px"],
            opacity: [null, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      ))}
    </div>
  );
};

export default function Footer() {
  const footerLinks = [
    {
      title: "Platform",
      links: [
        { name: "Analyze Media", href: "#" },
        { name: "Languages", href: "#" },
        { name: "Browser Extension", href: "#" },
        { name: "API Access", href: "#" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "How It Works", href: "#" },
        { name: "Spot the Deepfake", href: "#" },
        { name: "Research Papers", href: "#" },
        { name: "FAQ", href: "#" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
        { name: "Data Protection", href: "#" },
        { name: "Accessibility", href: "#" }
      ]
    },
    {
      title: "Connect",
      links: [
        { name: "Contact Us", href: "#" },
        { name: "Press Kit", href: "#" },
        { name: "Partnerships", href: "#" },
        { name: "Report Abuse", href: "#" }
      ]
    }
  ];

  return (
    <footer className="relative w-full bg-[#020202] border-t border-blue-500/30 pt-24 pb-12 overflow-hidden">
      
      {/* AI Visual Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
      </div>
      <FloatingParticles />
      
      {/* Glowing Energy Line at Top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_rgba(37,99,235,0.8)]" />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Identity Section */}
          <div className="lg:col-span-4 flex flex-col items-start gap-8">
            <div className="flex flex-col gap-4">
               <h2 className="text-3xl font-black tracking-tighter text-white drop-shadow-[0_0_10px_rgba(37,99,235,0.3)]">
                 SatyaVerify
               </h2>
               <p className="text-muted-foreground text-[14px] leading-relaxed max-w-[340px]">
                 Protecting truth in the digital age. India's first AI-powered deepfake detection platform for regional languages.
               </p>
            </div>

            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-blue-500/5 border border-blue-500/20 group hover:border-blue-500/40 transition-colors">
              <div className="relative flex h-2 w-2">
                 <motion.span 
                   animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }}
                   transition={{ duration: 2, repeat: Infinity }}
                   className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                 />
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-400/90">
                All systems operational
              </span>
            </div>
            
            <div className="flex gap-5">
               {[MessageSquare, Twitter, Facebook, Send].map((Icon, i) => (
                 <motion.a 
                   key={i} 
                   href="#" 
                   whileHover={{ y: -3, scale: 1.1 }}
                   className="text-white/30 hover:text-blue-400 transition-colors"
                 >
                   <Icon size={20} />
                 </motion.a>
               ))}
            </div>
          </div>

          {/* Nav Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-12">
            {footerLinks.map((section, i) => (
              <div key={i} className="flex flex-col gap-6">
                <h4 className="text-[12px] font-black uppercase tracking-[0.3em] text-white/40">{section.title}</h4>
                <ul className="flex flex-col gap-4">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 3, textShadow: "0 0 8px rgba(37,99,235,0.5)" }}
                        className="text-[13px] font-medium text-muted-foreground hover:text-blue-400 transition-all block"
                      >
                        {link.name}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-60">
           <div className="text-[12px] font-medium text-muted-foreground text-center md:text-left max-w-xl leading-relaxed">
             © 2026 <span className="text-white font-bold">SatyaVerify</span>. Developed in partnership with <span className="text-blue-500 font-bold">Ministry of Electronics & Information Technology</span>.
           </div>
           
           <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-white/10"></div>
              <span className="text-[12px] font-black uppercase tracking-[0.2em] text-white/50">Made in India 🇮🇳</span>
           </div>
        </div>

      </div>

      {/* Futuristic Accents */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none" />
    </footer>
  );
}
