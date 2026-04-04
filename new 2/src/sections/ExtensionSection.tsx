import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Zap, 
  Bell, 
  MessageSquare, 
  Twitter, 
  Facebook, 
  Instagram, 
  Youtube, 
  Send,
  Download
} from "lucide-react";

export default function ExtensionSection() {
  const platforms = [
    { icon: <MessageSquare size={20} />, name: "WhatsApp Web" },
    { icon: <Twitter size={20} />, name: "Twitter/X" },
    { icon: <Facebook size={20} />, name: "Facebook" },
    { icon: <Instagram size={20} />, name: "Instagram" },
    { icon: <Youtube size={20} />, name: "YouTube" },
    { icon: <Send size={20} />, name: "Telegram Web" }
  ];

  const features = [
    { icon: <Zap size={18} className="text-yellow-400" />, title: "Automatic Scanning", desc: "Real-time background verification" },
    { icon: <Bell size={18} className="text-blue-400" />, title: "Real-time Alerts", desc: "Instantly detect manipulated media" },
    { icon: <ShieldCheck size={18} className="text-emerald-400" />, title: "Community Reports", desc: "Crowdsourced verification indicators" },
    { icon: <MessageSquare size={18} className="text-purple-400" />, title: "WhatsApp Web Support", desc: "Direct integration for chat media" }
  ];

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20 text-center">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-black uppercase tracking-widest mb-6">
          Coming Soon
        </div>
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-6 leading-none">
          Verify Before <span className="text-blue-500">You Share</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          The ultimate browser extension for real-time media verification. Detect AI-generated content and misinformation directly on your favorite platforms.
        </p>
      </motion.div>

      {/* Main Extension Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-[1100px] w-full text-left">
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="liquid-glass rounded-[40px] p-10 border-white/5 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
            <Download size={200} />
          </div>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-900/40">
               <ShieldCheck size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">SatyaVerify Extension</h3>
              <p className="text-blue-400 text-sm font-bold">v1.0.0 Beta</p>
            </div>
          </div>

          <div className="space-y-6 mb-10">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                 <span className="text-xs font-bold uppercase tracking-widest text-white/70">WhatsApp Web Active</span>
               </div>
               <div className="text-sm text-muted-foreground">Previewing live integration for chat verification...</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {features.map((feature, i) => (
                 <div key={i} className="flex gap-3">
                   <div className="mt-1">{feature.icon}</div>
                   <div>
                     <div className="text-[14px] font-bold text-white">{feature.title}</div>
                     <div className="text-[11px] text-muted-foreground">{feature.desc}</div>
                   </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
             <div className="flex items-center gap-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Supported Platforms</span>
                <div className="flex gap-4 text-white/40">
                   {platforms.map((p, i) => (
                     <div key={i} className="hover:text-blue-400 transition-colors cursor-help" title={p.name}>
                       {p.icon}
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </motion.div>

        {/* Waitlist Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center lg:items-start"
        >
          <h4 className="text-2xl font-bold mb-4">Join the Waitlist</h4>
          <p className="text-muted-foreground mb-8 text-center lg:text-left leading-relaxed">
            Be the first to secure your digital footprint. Join 12,847 early adopters waiting for the beta launch.
          </p>
          
          <div className="w-full max-w-md flex flex-col gap-4">
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-white"
              />
              <button className="absolute right-2 top-2 h-10 px-6 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-blue-900/20">
                Join
              </button>
            </div>
            <div className="flex items-center gap-3 px-4 py-2">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-zinc-800 flex items-center justify-center text-[8px] font-bold">
                     U{i}
                   </div>
                 ))}
                 <div className="w-8 h-8 rounded-full border-2 border-background bg-blue-600 flex items-center justify-center text-[8px] font-bold">
                   +12k
                 </div>
               </div>
               <span className="text-[11px] text-muted-foreground font-medium">12,847 users already joined</span>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 w-full">
             <div className="flex items-center gap-4 text-blue-400 items-center justify-center lg:justify-start">
                <ShieldCheck size={20} />
                <span className="text-sm font-bold tracking-tight">Mobile App Coming Soon (Q3 2026)</span>
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
