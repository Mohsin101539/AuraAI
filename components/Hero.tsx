"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [showResponse, setShowResponse] = useState(false);
  
  const fullText = "Analyze my tech channel and generate a viral strategy...";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => setShowResponse(true), 800);
      }
    }, 50);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Predict. Generate. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-neon-violet">
            Dominate.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-light-grey max-w-2xl mx-auto mb-10">
          The AI dashboard that crafts high-CTR campaigns and writes your content in seconds.
        </p>
        
        <div className="flex gap-4 justify-center mb-20">
          <button className="btn-primary">Start Free Trial</button>
          <button className="btn-neon">View Demo</button>
        </div>
      </motion.div>

      {/* Terminal / Chat Interface */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="w-full max-w-3xl glass-card rounded-xl border border-white/10 text-left overflow-hidden shadow-2xl"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-onyx-light/50">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          <span className="ml-4 text-xs font-mono text-light-grey flex items-center gap-2">
            <Terminal className="w-3 h-3" /> aura-cli --brain=gpt-4o
          </span>
        </div>
        
        <div className="p-6 font-mono text-sm sm:text-base">
          <div className="text-electric-cyan mb-2">
            <span className="text-neon-violet">user@aura</span>:~$ {typedText}
            {!showResponse && <span className="animate-pulse">_</span>}
          </div>
          
          {showResponse && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-pure-white"
            >
              <div className="text-light-grey mb-2">Analyzing market trends... Generating strategy...</div>
              <div className="p-4 bg-onyx-light/40 rounded border border-electric-cyan/20">
                <p className="text-electric-cyan mb-1">🎯 Predicted CTR: 12.4%</p>
                <p>1. <strong>Hook:</strong> "Stop using Next.js like this..."</p>
                <p>2. <strong>Body:</strong> Breakdown of Server Components vs. Client Components.</p>
                <p>3. <strong>Thumbnail Idea:</strong> Dark mode IDE with glowing red syntax error.</p>
              </div>
              <div className="mt-2 text-green-400">Strategy saved to workspace.</div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
