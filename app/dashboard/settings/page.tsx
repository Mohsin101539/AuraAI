"use client";

import { useState, useEffect } from "react";
import { User, Key, Bell, Shield, CheckCircle2, X } from "lucide-react";
import { clsx } from "clsx";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

const Toggle = ({ enabled, onChange }: { enabled: boolean, onChange: () => void }) => (
  <button 
    onClick={onChange}
    className="w-12 h-6 rounded-full bg-onyx border border-white/20 p-1 flex items-center transition-colors"
  >
    <div 
      className={clsx(
        "w-4 h-4 rounded-full bg-electric-cyan transition-transform",
        enabled ? "translate-x-6" : "translate-x-0"
      )}
    />
  </button>
);

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const { theme, setTheme } = useTheme();
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Profile State
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: "Admin User",
    role: "Pro Dominator Tier",
    email: "admin@auraai.com"
  });
  const [editForm, setEditForm] = useState(profile);

  useEffect(() => {
    setMounted(true);
    const storedProfile = localStorage.getItem("aura_profile");
    if (storedProfile) {
      setProfile(JSON.parse(storedProfile));
      setEditForm(JSON.parse(storedProfile));
    }
  }, []);

  const handleSaveKeys = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(editForm);
    localStorage.setItem("aura_profile", JSON.stringify(editForm));
    setIsEditProfileOpen(false);
  };

  return (
    <div className="flex flex-col gap-8 pb-12 relative">
      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditProfileOpen && (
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
              className="glass-card p-8 max-w-md w-full relative"
            >
              <button 
                onClick={() => setIsEditProfileOpen(false)}
                className="absolute top-4 right-4 text-light-grey hover:text-pure-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h2 className="text-xl font-bold text-pure-white mb-6">Edit Profile</h2>
              
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-light-grey mb-2">Display Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full bg-onyx border border-white/10 rounded-lg py-3 px-4 text-pure-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-light-grey mb-2">Email Address</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full bg-onyx border border-white/10 rounded-lg py-3 px-4 text-pure-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-light-grey mb-2">Role / Title</label>
                  <input
                    type="text"
                    value={editForm.role}
                    onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                    className="w-full bg-onyx border border-white/10 rounded-lg py-3 px-4 text-pure-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-colors"
                  />
                </div>
                <div className="pt-4">
                  <button type="submit" className="btn-primary w-full">Save Changes</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h1 className="text-3xl font-bold text-pure-white mb-2">Settings</h1>
        <p className="text-light-grey">Manage your account and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* API Keys Settings */}
        <div className="md:col-span-2 glass-card p-8 border-neon-violet/20">
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-5 h-5 text-neon-violet" />
            <h2 className="text-xl font-bold text-pure-white">API Configuration</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-light-grey mb-2">OpenAI API Key</label>
              <input
                type="password"
                defaultValue="sk-proj-xxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full bg-onyx border border-white/10 rounded-lg py-3 px-4 text-pure-white focus:outline-none focus:border-neon-violet focus:ring-1 focus:ring-neon-violet transition-colors"
              />
              <p className="text-xs text-light-grey mt-2">Required for the AI Generator to function in production.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-light-grey mb-2">Supabase Project URL</label>
              <input
                type="text"
                defaultValue="https://xxxxxxxxxxxx.supabase.co"
                className="w-full bg-onyx border border-white/10 rounded-lg py-3 px-4 text-pure-white focus:outline-none focus:border-neon-violet focus:ring-1 focus:ring-neon-violet transition-colors"
              />
            </div>

            <button onClick={handleSaveKeys} className="btn-primary flex items-center gap-2">
              {saved && <CheckCircle2 className="w-4 h-4" />}
              {saved ? "Saved!" : "Save Keys"}
            </button>
          </div>
        </div>

        {/* Profile & Preferences */}
        <div className="flex flex-col gap-8">
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-5 h-5 text-electric-cyan" />
              <h2 className="text-lg font-bold text-pure-white">Profile</h2>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-electric-cyan to-neon-violet p-1">
                <div className="w-full h-full bg-onyx rounded-full flex items-center justify-center">
                  <span className="font-bold text-pure-white text-xl">{profile.name.charAt(0).toUpperCase()}</span>
                </div>
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-pure-white truncate">{profile.name}</p>
                <p className="text-sm text-light-grey truncate">{profile.role}</p>
              </div>
            </div>
            
            <button 
              onClick={() => {
                setEditForm(profile);
                setIsEditProfileOpen(true);
              }} 
              className="btn-neon w-full !py-2 !text-sm"
            >
              Edit Profile
            </button>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-light-grey" />
              <h2 className="text-lg font-bold text-pure-white">Preferences</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-light-grey" />
                  <span className="text-sm text-pure-white">Email Alerts</span>
                </div>
                <Toggle enabled={notifications} onChange={() => setNotifications(!notifications)} />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 flex items-center justify-center text-light-grey text-xs">🌙</span>
                  <span className="text-sm text-pure-white">Dark Mode</span>
                </div>
                {mounted && (
                  <Toggle 
                    enabled={theme === "dark"} 
                    onChange={() => setTheme(theme === "dark" ? "light" : "dark")} 
                  />
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
