"use client";

import React from "react";
import { Target, Clock } from "lucide-react";

const CurriculumSubject = ({ SubjectData, colors }) => {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto px-4">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="text-3xl font-bold mb-4">
            {SubjectData.curriculum.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {SubjectData.curriculum.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SubjectData.curriculum.curriculumTopics.map((item, index) => {
            return (
              <div
                key={index}
                className="flex flex-col justify-between max-w-md mx-auto bg-white rounded-lg border border-gray-200 shadow-sm p-6 w-full hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 bg-transparent rounded-lg flex items-center justify-center">
                      <Target
                        className={`w-5 h-5 ${colors?.textColor}`}
                      />
                    </div>
                    <span className="text-black bg-gray-100 px-2 py-1 rounded-full text-xs font-medium">
                      {item.level}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h2>
                  <p className="text-gray-500 mb-4 text-sm">{item.description}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 text-sm">{item.duration}</span>
                  </div>

                  <div className="border-t border-gray-100 mb-4"></div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">
                      Topics Covered:
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {item.topics.map((topic, i) => (
                        <span
                          key={i}
                          className={`py-0.5 px-1 border text-gray-700 rounded-full text-xs font-semibold ${colors?.hoverColor} transition-colors hover:${colors?.borderColor}`}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CurriculumSubject;