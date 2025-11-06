"use client";

import React, { useState } from "react";
import Switch from "@/components/ui/SwitchIOS";
import { BookOpen } from "lucide-react";

const CurriculumOverview = ({ curriculumData }) => {
  const [activeExamBoards, setActiveExamBoards] = useState(
    curriculumData?.examBoards.reduce(
      (acc, board) => ({ ...acc, [board]: true }),
      {},
    ),
  );

  const toggleExamBoard = (board) => {
    setActiveExamBoards((prev) => ({
      ...prev,
      [board]: !prev[board],
    }));
  };

  const filteredSubjects = curriculumData?.subjects.filter((subject) =>
    subject.examBoards.some((board) => activeExamBoards[board]),
  );

  return (
    <div
      className={`text-left bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-8 my-20`}
    >
      <h2 className="text-3xl font-bold mb-6 text-gray-900 flex items-center">
        <BookOpen className={`h-8 w-8 mr-3 text-rose-600`} />
        {curriculumData?.title}
      </h2>
      <p className="text-gray-700 mb-8 text-lg leading-relaxed">
        {curriculumData?.description}
      </p>

      {curriculumData?.examBoards.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            {curriculumData?.filterLabel}
          </h3>
          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {curriculumData?.examBoards.map((board) => (
                <div key={board} className="flex items-center space-x-2">
                  <Switch
                    id={board}
                    checked={activeExamBoards[board]}
                    onCheckedChange={() => toggleExamBoard(board)}
                  />
                  <label
                    htmlFor={board}
                    className="text-sm font-medium text-gray-700 cursor-pointer"
                  >
                    {board}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {filteredSubjects.map((subject, index) => (
          <div
            key={index}
            className={`bg-white/60 backdrop-blur-sm rounded-lg p-4 !border-l-4 !border-rose-400`}
          >
            <h4 className="font-semibold text-gray-900 mb-2">{subject.name}</h4>
            <p className="text-sm text-gray-700 mb-2">{subject.description}</p>
            <div className="flex flex-wrap gap-1">
              {subject.examBoards.map((board) => (
                <span
                  key={board}
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    activeExamBoards[board]
                      ? "bg-rose-100 text-rose-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {board}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurriculumOverview;
