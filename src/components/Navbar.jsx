import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b-4 border-slate-200 shadow-sm">
      <div className="flex items-center justify-between h-20 px-4 lg:px-8">
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <img src="/anidraw/icon.png" alt="" width="48" height="48" className="w-12 h-12 rounded-xl group-hover:scale-110 transition-transform duration-300" />
            <span className="font-heading font-extrabold text-2xl text-slate-800">AniDraw</span>
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/docs" className="text-base font-bold text-slate-600 hover:text-blue-500 transition-colors">
            Dokumentasi
          </Link>
          <Link to="/diagrams" className="text-base font-bold text-slate-600 hover:text-blue-500 transition-colors hidden sm:block">
            Diagram
          </Link>
          <a href="https://github.com/furqonaugust17/capstone-project" target="_blank" rel="noreferrer" className="px-5 py-2 text-sm font-bold text-white bg-slate-800 rounded-2xl hover:bg-slate-700 hover:-translate-y-1 transition-all duration-300 hidden sm:block">
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
