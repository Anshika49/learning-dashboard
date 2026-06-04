"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

 export default function ActivityTile() {
//   const activity = Array.from({ length: 42 }, () =>
//     Math.floor(Math.random() * 4)
//   );
const [activity, setActivity] = useState<number[]>([]);

useEffect(() => {
  setActivity(
    Array.from({ length: 42 }, () =>
      Math.floor(Math.random() * 4)
    )
  );
}, []);
if (activity.length === 0) return null;

  // Convert activity data to chart data (group by weeks)
  const chartData = Array.from({ length: 6 }, (_, weekIndex) => {
    const weekStart = weekIndex * 7;
    const weekActivities = activity.slice(weekStart, weekStart + 7);
    const total = weekActivities.reduce((sum, val) => sum + val, 0);
    return {
      week: `W${weekIndex + 1}`,
      progress: Math.round((total / 28) * 100), // percentage
    };
  });

  return (
    
    <article
      className="
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900
      p-6
    "
    >
      <h2 className="mb-4 text-xl font-semibold text-white">
        Learning Activity
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grid View */}
        <div>
          <div className="grid grid-cols-7 gap-y-2 gap-x-1 ">
            {activity.map((value, index) => (
              <div
                key={index}
                className={`
                  h-4
                  w-4
                  rounded-sm
                  ${
                    value === 0
                      ? "bg-zinc-800"
                      : value === 1
                      ? "bg-cyan-900"
                      : value === 2
                      ? "bg-cyan-700"
                      : "bg-cyan-500"
                  }
                `}
              />
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-400">
            Daily learning activity
          </p>
        </div>

        {/* Line Chart */}
        
        <div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
              <XAxis dataKey="week" stroke="#a1a1aa" />
              <YAxis stroke="#a1a1aa" />
              <Tooltip 
                contentStyle={{ backgroundColor: "#27272a", border: "1px solid #3f3f46" }}
                labelStyle={{ color: "#fff" }}
              />
              <Line 
                type="monotone" 
                dataKey="progress" 
                stroke="#06b6d4" 
                strokeWidth={2}
                dot={{ fill: "#06b6d4", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="mt-4 text-sm text-zinc-400">
            Weekly progress percentage
          </p>
        </div>
      </div>
    </article>
  );
}