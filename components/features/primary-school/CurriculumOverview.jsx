"use client";

import React from "react";
import { BookOpen } from "lucide-react";

const CurriculumOverview = ({ subjects, color }) => {
  const colorMap = {
    rose: "#f43f5e", // rose-500
    blue: "#3b82f6", // blue-500
    green: "#10b981", // green-500
    purple: "#8b5cf6", // purple-500
    amber: "#f59e0b", // amber-500
    red: "#ef4444", // red-500
    cyan: "#06b6d4", // cyan-500
    violet: "#8b5cf6", // violet-500
    teal: "#14b8a6", // teal-500
  };
  const borderColorValue = colorMap[color] || "#6b7280"; // fallback to gray-500
  return (
    <div className="space-y-12 mb-16">
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 flex items-center">
          <BookOpen className={`h-8 w-8 mr-3 text-${color}-600`} />
          Curriculum Overview
        </h2>
        {/* fixxxxxxxxxxxxxxxx */}
        <p className="text-gray-700 mb-8 text-lg leading-relaxed">
          Our primary school curriculum covers all essential foundation subjects
          for Key Stage 2, designed to build strong academic fundamentals while
          fostering creativity and critical thinking.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className="text-left bg-white/60 backdrop-blur-sm rounded-lg p-4 border-l-4"
              style={{ borderLeftColor: borderColorValue }}
            >
              <h4 className="font-semibold text-gray-900 mb-2">
                {subject.name}
              </h4>
              <p className="text-sm text-gray-700">{subject.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurriculumOverview;
