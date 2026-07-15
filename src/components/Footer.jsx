import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-8 mt-auto border-t-4 border-slate-200 bg-white">
      <div className="container mx-auto px-4 text-center text-sm font-bold text-slate-400">
        &copy; {new Date().getFullYear()} AniDraw Documentation. Dibuat dengan 🧡 untuk pendidikan anak-anak.
      </div>
    </footer>
  );
};

export default Footer;
