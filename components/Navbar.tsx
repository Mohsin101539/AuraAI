"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-x-0 !border-b-white/5 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-electric-cyan to-neon-violet flex items-center justify-center p-[1px]">
            <div className="w-full h-full bg-onyx rounded-xl flex items-center justify-center transition-colors group-hover:bg-transparent">
              <Sparkles className="text-electric-cyan w-5 h-5 group-hover:text-white transition-colors" />
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight text-pure-white">AuraAI</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-light-grey">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-light-grey hover:text-white transition-colors hidden sm:block">
            Login
          </Link>
          <Link href="/login" className="btn-neon !py-2 !px-5 !text-sm">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
