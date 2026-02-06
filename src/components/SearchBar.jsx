import React from "react";

const SearchBar = ({ search, setSearch, fetchWeather }) => {
  return (
    <div className="max-w-6xl m-auto px-4 sm:px-0">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchWeather(search);
        }}
        className="flex gap-2 mb-6 sm:mb-10"
      >
        <input
          type="text"
          placeholder="Search city..."
          className="w-full bg-white/50 border-none p-3 sm:p-4 rounded-2xl focus:ring-2 focus:ring-blue-300 outline-none transition-all placeholder:text-slate-400 text-sm sm:text-base"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500/80 hover:bg-blue-600 text-white px-4 sm:px-6 rounded-2xl transition-all active:scale-95 text-sm sm:text-base whitespace-nowrap"
        >
          Go
        </button>
      </form>
    </div>
  );
};

export default SearchBar;