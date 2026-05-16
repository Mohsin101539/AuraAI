"use client";

import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockData = [
  { day: "1", ctr: 2.4 }, { day: "5", ctr: 3.1 }, { day: "10", ctr: 3.8 },
  { day: "15", ctr: 5.2 }, { day: "20", ctr: 7.9 }, { day: "25", ctr: 10.1 },
  { day: "30", ctr: 14.5 },
];

export default function DashboardPage() {
  const [isChartReady, setIsChartReady] = useState(false);

  useEffect(() => {
    setIsChartReady(true);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-pure-white mb-2">Welcome back.</h1>
        <p className="text-light-grey">Here is your campaign performance overview.</p>
      </div>

      {/* Analytics Chart */}
      <div className="glass-card p-6 h-[400px] flex flex-col">
        <h2 className="text-lg font-bold text-pure-white mb-4">Predicted CTR over 30 Days</h2>
        <div className="flex-1 w-full relative">
          {isChartReady && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="day" stroke="#a0a0a5" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#a0a0a5" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#121218", borderColor: "#00ffff30", borderRadius: "8px" }}
                  itemStyle={{ color: "#00ffff" }}
                />
                <Line 
                  type="monotone" 
                  dataKey="ctr" 
                  stroke="#00ffff" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: "#121218", stroke: "#00ffff", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "#00ffff" }}
                  animationDuration={2000}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
