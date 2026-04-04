import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ_DATA = [
  {
    question: "How does AI image detection work?",
    answer: "Our AI image detection models analyze pixel-level artifacts, noise patterns, and structural inconsistencies that are characteristic of AI generation, providing a highly accurate assessment of an image's authenticity."
  },
  {
    question: "What AI image generators can you detect?",
    answer: "Our AI image detector can identify content from DALL-E, DALL-E 2, Midjourney, Stable Diffusion, Adobe Firefly, Canva AI, and hundreds of other AI image generation tools. We continuously update our detection models to identify new AI image generators as they emerge in the market."
  },
  {
    question: "What image formats are supported for AI detection?",
    answer: "We support all standard image formats including JPEG, PNG, WEBP, and TIFF for AI detection analysis."
  },
  {
    question: "Can you detect AI-generated profile pictures and avatars?",
    answer: "Yes, our models are specifically trained to identify synthetic human faces, deepfakes, and AI-generated profile pictures with high accuracy."
  },
  {
    question: "How fast is AI image analysis?",
    answer: "Our basic analysis takes around 2 seconds per image, while our enterprise plans offer real-time processing with sub-500ms response times."
  },
  {
    question: "Is there an API for AI image detection?",
    answer: "Yes, we offer a robust REST API for enterprise customers to integrate our AI detection directly into their existing platforms and workflows."
  },
  {
    question: "Can you detect manipulated or edited images?",
    answer: "In addition to fully AI-generated images, our system can detect localized manipulations, specific edits, and face-swaps applied to otherwise authentic photos."
  },
  {
    question: "What industries use AI image detection?",
    answer: "Our technology is widely used in Financial Services for KYC, E-commerce, Publishing, Dating platforms, and Social Media networks to ensure content authenticity."
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(1); // Default second one open based on screenshot

  return (
    <section className="w-full max-w-[1000px] mx-auto px-6 py-16 md:py-24 animate-in fade-in duration-1000">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6">
          AI Image Detection FAQ
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Common questions about AI image detection and visual content authentication
        </p>
      </div>

      <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
        {FAQ_DATA.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`border-b border-border last:border-0 ${isOpen ? 'bg-white/5' : 'bg-transparent'}`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-3.5 h-3.5 rounded-full flex-shrink-0 transition-colors ${
                    isOpen ? "bg-foreground" : "bg-muted-foreground"
                  }`} />
                  <span className={`text-[17px] font-bold transition-colors ${
                    isOpen ? "text-foreground" : "text-muted-foreground"
                  }`}>
                    {faq.question}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-4" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isOpen ? "max-h-[400px] opacity-100 pb-5" : "max-h-0 opacity-0"
                }`}
              >
                <div className="ml-[42px] mr-6 pl-4 border-l-2 border-border/50">
                  <p className="text-muted-foreground leading-relaxed text-[15px]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
