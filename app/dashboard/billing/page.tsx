"use client";

import { CreditCard, CheckCircle2, Zap } from "lucide-react";

export default function BillingPage() {
  const handleManageBilling = () => {
    alert("Demo Mode: In a production environment, this would open the Stripe Customer Portal.");
  };

  return (
    <div className="flex flex-col gap-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-pure-white mb-2">Billing & Usage</h1>
        <p className="text-light-grey">Manage your subscription and track AI generation limits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Current Plan Overview */}
        <div className="md:col-span-2 glass-card p-8 border-electric-cyan/20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-5 h-5 text-electric-cyan" />
                <h2 className="text-xl font-bold text-pure-white">Current Plan: Dominator Pro</h2>
              </div>
              <p className="text-light-grey">You are on the highest tier. Unleash maximum growth.</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-pure-white">$99<span className="text-lg text-light-grey font-normal">/mo</span></p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3 text-light-grey">
              <CheckCircle2 className="w-5 h-5 text-electric-cyan" />
              <span>Unlimited AI Strategy Generations</span>
            </div>
            <div className="flex items-center gap-3 text-light-grey">
              <CheckCircle2 className="w-5 h-5 text-electric-cyan" />
              <span>Advanced Viral Hooks & Thumbnail Ideas</span>
            </div>
            <div className="flex items-center gap-3 text-light-grey">
              <CheckCircle2 className="w-5 h-5 text-electric-cyan" />
              <span>Priority API Processing</span>
            </div>
          </div>

          <button 
            onClick={handleManageBilling}
            className="btn-primary flex items-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            Manage Subscription
          </button>
        </div>

        {/* Usage Stats */}
        <div className="glass-card p-6 flex flex-col gap-6">
          <div>
            <h3 className="text-lg font-bold text-pure-white mb-2">Usage This Month</h3>
            <p className="text-sm text-light-grey">Your AI generation limits reset on June 1st.</p>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-light-grey">AI Generations</span>
              <span className="text-pure-white font-bold">45 / ∞</span>
            </div>
            <div className="w-full bg-onyx rounded-full h-2 overflow-hidden border border-white/5">
              <div className="bg-gradient-to-r from-electric-cyan to-neon-violet h-full w-[45%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-light-grey">Saved Campaigns</span>
              <span className="text-pure-white font-bold">12 / 100</span>
            </div>
            <div className="w-full bg-onyx rounded-full h-2 overflow-hidden border border-white/5">
              <div className="bg-electric-cyan h-full w-[12%]" />
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5">
            <p className="text-xs text-light-grey text-center">Need custom limits for an agency? <button className="text-electric-cyan hover:underline">Contact Support</button></p>
          </div>
        </div>

      </div>
    </div>
  );
}
