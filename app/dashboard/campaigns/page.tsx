"use client";

import { useEffect, useState } from "react";
import { Bookmark, Clock, Trash2, Copy, Check, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Campaign = {
  id: string;
  prompt: string;
  strategy: string;
  date: string;
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("aura_campaigns") || "[]");
    saved.sort((a: Campaign, b: Campaign) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setCampaigns(saved);
  }, []);

  const handleDelete = (id: string) => {
    const updated = campaigns.filter(c => c.id !== id);
    setCampaigns(updated);
    localStorage.setItem("aura_campaigns", JSON.stringify(updated));
    setDeleteConfirmId(null);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirmId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card p-8 max-w-md w-full border-red-500/30 shadow-[0_0_40px_-10px_rgba(239,68,68,0.2)]"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4 text-red-500">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-pure-white mb-2">Delete Campaign?</h3>
                <p className="text-light-grey mb-8">This action cannot be undone. Are you sure you want to permanently delete this strategy?</p>
                <div className="flex gap-4 w-full">
                  <button 
                    onClick={() => setDeleteConfirmId(null)}
                    className="flex-1 py-3 px-4 rounded-lg bg-onyx border border-white/10 hover:bg-white/5 transition-colors text-pure-white font-medium"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => handleDelete(deleteConfirmId)}
                    className="flex-1 py-3 px-4 rounded-lg bg-red-500/20 border border-red-500/30 hover:bg-red-500/30 transition-colors text-red-400 font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h1 className="text-3xl font-bold text-pure-white mb-2">Saved Campaigns</h1>
        <p className="text-light-grey">Your personal library of high-converting strategies.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {campaigns.length === 0 ? (
          <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
            <Bookmark className="w-12 h-12 text-white/20 mb-4" />
            <h3 className="text-xl font-bold text-pure-white mb-2">No campaigns saved yet</h3>
            <p className="text-light-grey">Go to the AI Generator to craft your first strategy.</p>
          </div>
        ) : (
          campaigns.map((campaign, i) => (
            <motion.div 
              key={campaign.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 relative group"
            >
              <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleCopy(campaign.id, campaign.strategy)}
                  className="p-2 bg-onyx-light border border-white/10 rounded-lg text-light-grey hover:text-electric-cyan hover:border-electric-cyan/30 transition-all"
                  title="Copy Strategy"
                >
                  {copiedId === campaign.id ? <Check className="w-4 h-4 text-electric-cyan" /> : <Copy className="w-4 h-4" />}
                </button>
                <button 
                  onClick={() => setDeleteConfirmId(campaign.id)}
                  className="p-2 bg-onyx-light border border-white/10 rounded-lg text-light-grey hover:text-red-400 hover:border-red-400/30 transition-all"
                  title="Delete Campaign"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-light-grey mb-4">
                <Clock className="w-4 h-4" />
                {new Date(campaign.date).toLocaleString()}
              </div>

              <div className="mb-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-neon-violet mb-2">Original Prompt</h4>
                <p className="text-pure-white italic">"{campaign.prompt}"</p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-bold tracking-wider text-electric-cyan mb-2">Generated Strategy</h4>
                <div className="bg-onyx-light/50 p-4 rounded-lg border border-white/5 text-sm text-light-grey whitespace-pre-wrap relative">
                  {campaign.strategy}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
