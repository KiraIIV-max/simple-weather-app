import React from "react";
import { Wind } from 'lucide-react';
import { Droplets } from 'lucide-react';

const WeatherStats = ({ data }) => {
  return (
    <div className="grid mx-4 sm:mx-10 lg:absolute lg:bottom-50 lg:left-135 grid-cols-2 gap-4 sm:gap-7 mt-6 lg:mt-0 max-w-md lg:max-w-none">
      <div className="bg-white/30 p-3 sm:p-4 rounded-3xl backdrop-blur-sm hover:bg-white/40 transition-colors">
        <p className="text-[10px] flex items-center justify-center gap-1 sm:gap-2 text-slate-500 uppercase tracking-[0.2em] mb-1">
          Humidity <Droplets size={14} className="sm:w-4 sm:h-4"/>
        </p>
        <p className="text-center text-lg sm:text-xl font-medium">{data.main.humidity}%</p>
      </div>
      <div className="bg-white/30 p-3 sm:p-4 rounded-3xl backdrop-blur-sm hover:bg-white/40 transition-colors">
        <p className="text-[10px] flex items-center justify-center gap-1 sm:gap-2 text-slate-500 uppercase tracking-[0.2em] mb-1">
          Wind <Wind size={14} className="sm:w-4 sm:h-4"/>
        </p>
        <p className="text-center text-lg sm:text-xl font-medium">{data.wind.speed} km/h</p>
      </div>
    </div>
  );
};

export default WeatherStats;