"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { clsx } from "clsx";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing.</h2>
        <p className="text-light-grey max-w-2xl mx-auto text-lg mb-8">
          Unlock the full power of AuraAI and scale your operations.
        </p>

        {/* Toggle Switch */}
        <div className="flex items-center justify-center gap-4">
          <span className={clsx("text-sm font-medium", !isYearly ? "text-pure-white" : "text-light-grey")}>
            Monthly
          </span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-7 rounded-full bg-onyx border border-white/20 p-1 flex items-center transition-colors"
          >
            <div 
              className={clsx(
                "w-5 h-5 rounded-full bg-electric-cyan transition-transform",
                isYearly ? "translate-x-7" : "translate-x-0"
              )}
            />
          </button>
          <span className={clsx("text-sm font-medium", isYearly ? "text-pure-white" : "text-light-grey")}>
            Yearly <span className="text-neon-violet ml-1">(Save 20%)</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Basic Tier */}
        <div className="glass-card p-8 flex flex-col">
          <h3 className="text-2xl font-bold mb-2">Creator</h3>
          <p className="text-light-grey mb-6">Perfect for solo creators starting out.</p>
          <div className="text-4xl font-extrabold mb-8">
            ${isYearly ? "29" : "39"} <span className="text-lg font-medium text-light-grey">/mo</span>
          </div>
          <ul className="flex flex-col gap-4 mb-10 flex-1">
            {["100 AI Generations/mo", "Basic CTR Prediction", "1 Workspace", "Email Support"].map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-electric-cyan/20 flex items-center justify-center">
                  <Check className="w-3 h-3 text-electric-cyan" />
                </div>
                <span className="text-light-grey">{feature}</span>
              </li>
            ))}
          </ul>
          <button className="btn-neon w-full">Choose Creator</button>
        </div>

        {/* Pro Tier */}
        <div className="glass-card p-8 flex flex-col border-electric-cyan/50 shadow-[0_0_30px_-10px_rgba(0,255,255,0.2)] relative">
          <div className="absolute top-0 right-0 bg-gradient-to-r from-electric-cyan to-neon-violet text-pure-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
            MOST POPULAR
          </div>
          <h3 className="text-2xl font-bold mb-2">Dominator</h3>
          <p className="text-light-grey mb-6">For serious businesses and agencies.</p>
          <div className="text-4xl font-extrabold mb-8">
            ${isYearly ? "79" : "99"} <span className="text-lg font-medium text-light-grey">/mo</span>
          </div>
          <ul className="flex flex-col gap-4 mb-10 flex-1">
            {["Unlimited AI Generations", "Advanced CTR Analytics", "Unlimited Workspaces", "Priority 24/7 Support", "Custom AI Models"].map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-neon-violet/20 flex items-center justify-center">
                  <Check className="w-3 h-3 text-neon-violet" />
                </div>
                <span className="text-pure-white">{feature}</span>
              </li>
            ))}
          </ul>
          <button className="btn-primary w-full">Go Dominator</button>
        </div>
      </div>
    </section>
  );
}
