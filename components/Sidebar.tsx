"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Sparkles, LayoutDashboard, Wand2, Bookmark, Settings, LogOut, CreditCard } from "lucide-react";
import { clsx } from "clsx";
import { supabase } from "@/lib/supabase";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    document.cookie = "aura_auth=; path=/; max-age=0";
    router.push("/login");
  };

  const navLinks = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/generator", label: "AI Generator", icon: Wand2 },
    { href: "/dashboard/campaigns", label: "Saved Campaigns", icon: Bookmark },
    { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 fixed top-0 left-0 bottom-0 glass-card rounded-none border-y-0 border-l-0 !border-r-white/5 z-40 hidden md:flex flex-col">
      <div className="h-20 flex items-center px-6 border-b border-white/5 shrink-0">
        <Link href="/" className="flex items-center gap-2 group">
          <Sparkles className="text-electric-cyan w-5 h-5 group-hover:text-white transition-colors" />
          <span className="text-xl font-bold tracking-tight text-pure-white">AuraAI</span>
        </Link>
      </div>

      <nav className="flex-1 py-6 px-4 flex flex-col gap-2">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors",
                isActive
                  ? "bg-electric-cyan/10 text-electric-cyan border border-electric-cyan/20"
                  : "text-light-grey hover:bg-white/5 hover:text-pure-white border border-transparent"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button 
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-light-grey hover:bg-red-500/10 hover:text-red-400 transition-colors text-left"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
