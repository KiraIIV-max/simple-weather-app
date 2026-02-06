import React from "react";
import { Sun } from 'lucide-react';

const MainWeather = ({ data }) => {
  return (
    <section className="w-full max-w-md lg:relative lg:left-135 bg-white/40 backdrop-blur-xl border border-white/20 p-6 sm:p-8 rounded-[2.5rem] shadow-2xl mx-auto lg:mx-0">
      <div className="text-center animate-fade-in">
        <h1 className="text-2xl sm:text-3xl font-light tracking-wide">{data.name}</h1>
        <div className="my-4 sm:my-6">
          <span className="text-6xl sm:text-8xl items-center flex justify-center gap-6 sm:gap-10 font-extralight italic">
             <span>
               <Sun size={70} className="text-amber-300 sm:w-[90px] sm:h-[90px]" />
             </span>
             <span>
              {Math.round(data.main.temp)}°
             </span>
          </span>
        </div>
        <p className="text-slate-500 text-lg sm:text-xl capitalize mb-6 sm:mb-8">
          {data.weather[0].description}
        </p>
      </div>
    </section>
  );
};

export default MainWeather;