"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Brain, LineChart, Database } from "lucide-react";
import React from "react";

const FeatureCard = ({ 
  title, 
  description, 
  icon: Icon 
}: { 
  title: string, 
  description: string, 
  icon: React.ElementType 
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full p-8 glass-card cursor-pointer group"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="w-14 h-14 rounded-lg bg-electric-cyan/10 flex items-center justify-center mb-6 border border-electric-cyan/20 group-hover:bg-electric-cyan/20 transition-colors"
      >
        <Icon className="w-7 h-7 text-electric-cyan" />
      </div>
      <h3 style={{ transform: "translateZ(30px)" }} className="text-xl font-bold mb-3">{title}</h3>
      <p style={{ transform: "translateZ(20px)" }} className="text-light-grey leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default function Features() {
  const features = [
    {
      title: "AI Content Generation",
      description: "Instantly generate high-converting copy, scripts, and marketing strategies tailored to your exact niche and audience.",
      icon: Brain
    },
    {
      title: "CTR Prediction",
      description: "Stop guessing. Our AI analyzes millions of data points to predict the click-through rate of your titles and thumbnails before you hit publish.",
      icon: LineChart
    },
    {
      title: "Workspace Storage",
      description: "Save your best performing campaigns, generated strategies, and analytics in a secure, organized cloud workspace.",
      icon: Database
    }
  ];

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Unfair Advantage.</h2>
        <p className="text-light-grey max-w-2xl mx-auto text-lg">
          Everything you need to dominate your market, powered by bleeding-edge AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 [perspective:1000px]">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  );
}
