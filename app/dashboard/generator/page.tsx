"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Save, CheckCircle2 } from "lucide-react";

export default function GeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setResponse(null);
    setIsSaved(false);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (res.ok) {
        setResponse(data.strategy);
      } else {
        alert(data.error || "Failed to generate strategy.");
      }
    } catch (err) {
      alert("An error occurred while communicating with the AI.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!response) return;

    // Local Storage Fallback implementation for Demo Mode
    const savedCampaigns = JSON.parse(localStorage.getItem("aura_campaigns") || "[]");
    
    const newCampaign = {
      id: Date.now().toString(),
      prompt,
      strategy: response,
      date: new Date().toISOString()
    };
    
    savedCampaigns.push(newCampaign);
    localStorage.setItem("aura_campaigns", JSON.stringify(savedCampaigns));
    
    setIsSaved(true);
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-pure-white mb-2">AI Generator</h1>
        <p className="text-light-grey">Instantly craft viral marketing strategies.</p>
      </div>

      <div className="glass-card p-6 border-neon-violet/30">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-neon-violet/20 flex items-center justify-center">
            <Brain className="w-5 h-5 text-neon-violet" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-pure-white">Strategy Console</h2>
            <p className="text-sm text-light-grey">Activating elite growth marketer module.</p>
          </div>
        </div>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="E.g., I'm launching a new SaaS product for video editors. What should my launch strategy and YouTube hook be?"
          className="w-full bg-onyx border border-white/10 rounded-xl p-4 text-pure-white mb-4 focus:outline-none focus:border-neon-violet focus:ring-1 focus:ring-neon-violet transition-colors min-h-[160px] resize-y"
        />

        <div className="flex justify-end">
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !prompt}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isGenerating ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white/30 border-t-pure-white rounded-full"
                />
                Thinking...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Strategy
              </>
            )}
          </button>
        </div>

        {response && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 pt-8 border-t border-white/10"
          >
            <div className="bg-onyx-light/50 rounded-xl p-6 border border-white/5 whitespace-pre-wrap text-pure-white leading-relaxed">
              {response}
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleSave}
                disabled={isSaved}
                className="btn-neon !py-2 !px-4 text-sm flex items-center gap-2"
              >
                {isSaved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-green-400">Saved to Workspace</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save to Workspace
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
