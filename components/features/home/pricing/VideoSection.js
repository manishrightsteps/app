'use client'

import { Pause, Play } from "lucide-react";
import React, { useState } from "react";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };
  return (
    <div className="max-w-5xl mx-auto mb-20">
      <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl">
        {/* Video Background */}
        <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900">
          {/* Video Placeholder with overlay text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-4xl md:text-6xl font-bold mb-4 opacity-80">
                Learn without limits
              </h3>
              <p className="text-xl md:text-2xl opacity-60">
                Discover Right Steps features and pricing
              </p>
            </div>
          </div>
          
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center group"
          >
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-6 transition-all group-hover:bg-white/30 group-hover:scale-110">
              {isPlaying ? (
                <Pause className="h-12 w-12 text-white" />
              ) : (
                <Play className="h-12 w-12 text-white ml-1" />
              )}
            </div>
          </button>

          {/* Video Controls Bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
            <div className="flex items-center justify-between text-white text-sm">
              <div className="flex items-center space-x-4">
                <span className="opacity-80">Nov 6 • 04:30:44 AM</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-400 font-medium">LIVE</span>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-white/20 rounded-full h-1">
                <div className="bg-white h-1 rounded-full" style={{ width: '35%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
