import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative w-full md:max-w-md mb-0">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <Search className="w-6 h-6 text-blue-400" />
      </div>
      <input
        type="text"
        className="block w-full p-4 pl-12 text-base font-bold text-slate-700 bg-blue-50 border-4 border-blue-100 rounded-3xl focus:ring-blue-500 focus:border-blue-500 placeholder-blue-300 transition-all outline-none"
        placeholder="Cari diagram, alur, dsb..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
