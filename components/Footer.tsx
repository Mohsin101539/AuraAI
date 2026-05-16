import Link from "next/link";
import { Sparkles, Hash, Globe, Code } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-onyx-light/20 backdrop-blur-sm mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Sparkles className="text-electric-cyan w-5 h-5" />
          <span className="text-xl font-bold tracking-tight text-pure-white">AuraAI</span>
        </div>
        
        <div className="flex gap-6 text-sm text-light-grey">
          <Link href="#" className="hover:text-pure-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-pure-white transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-pure-white transition-colors">Contact</Link>
        </div>

        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-light-grey hover:text-white">
            <Hash className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-light-grey hover:text-white">
            <Globe className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-light-grey hover:text-white">
            <Code className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="text-center pb-8 text-xs text-white/30">
        &copy; {new Date().getFullYear()} AuraAI. All rights reserved.
      </div>
    </footer>
  );
}
