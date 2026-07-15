import React from 'react';
import { ZoomIn, ZoomOut, Maximize, Minimize, RotateCcw, Download } from 'lucide-react';

const Toolbar = ({ utils, onDownload, onToggleFullscreen, isFullscreen }) => {
  const { zoomIn, zoomOut, resetTransform } = utils;

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 p-2 bg-white/90 backdrop-blur-md border-4 border-slate-200 rounded-3xl shadow-[0_6px_0_0_rgba(226,232,240,1)] opacity-0 group-hover:opacity-100 transition-all duration-300 focus-within:opacity-100 group-hover:-translate-y-2 group-hover:-translate-x-1/2">
      <button
        onClick={() => zoomIn()}
        className="p-3 text-slate-600 bg-slate-50 hover:bg-blue-100 hover:text-blue-500 rounded-2xl transition-all hover:scale-110 active:scale-95"
        title="Zoom In"
      >
        <ZoomIn className="w-6 h-6" />
      </button>
      
      <button
        onClick={() => zoomOut()}
        className="p-3 text-slate-600 bg-slate-50 hover:bg-blue-100 hover:text-blue-500 rounded-2xl transition-all hover:scale-110 active:scale-95"
        title="Zoom Out"
      >
        <ZoomOut className="w-6 h-6" />
      </button>

      <div className="w-1.5 h-8 mx-1 bg-slate-200 rounded-full"></div>

      <button
        onClick={() => resetTransform()}
        className="p-3 text-slate-600 bg-slate-50 hover:bg-teal-100 hover:text-teal-500 rounded-2xl transition-all hover:scale-110 active:scale-95"
        title="Reset Zoom"
      >
        <RotateCcw className="w-6 h-6" />
      </button>

      <button
        onClick={onToggleFullscreen}
        className="p-3 text-slate-600 bg-slate-50 hover:bg-purple-100 hover:text-purple-500 rounded-2xl transition-all hover:scale-110 active:scale-95"
        title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
      >
        {isFullscreen ? <Minimize className="w-6 h-6" /> : <Maximize className="w-6 h-6" />}
      </button>

      <div className="w-1.5 h-8 mx-1 bg-slate-200 rounded-full"></div>

      <button
        onClick={onDownload}
        className="p-3 text-white bg-teal-500 hover:bg-teal-400 rounded-2xl transition-all hover:scale-110 active:scale-95 shadow-[0_4px_0_0_#14b8a6] hover:shadow-[0_6px_0_0_#14b8a6] active:shadow-none active:translate-y-1"
        title="Download Diagram"
      >
        <Download className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Toolbar;
