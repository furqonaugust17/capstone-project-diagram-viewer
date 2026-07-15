import React, { useRef, useEffect, useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Loader2 } from 'lucide-react';
import { STORAGE_CONFIG } from '../config/storage';
import Toolbar from './Toolbar';

const DiagramViewer = ({ diagram }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef(null);

  const svgUrl = diagram.filename.startsWith('http') 
    ? diagram.filename 
    : `${STORAGE_CONFIG.baseUrl}/${diagram.filename}`;
  
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = svgUrl;
    a.download = diagram.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full bg-slate-50 border-4 border-slate-200 overflow-hidden group ${
        isFullscreen ? 'h-screen border-0 rounded-none' : 'h-[600px] rounded-3xl shadow-inner'
      }`}
    >
      
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10 backdrop-blur-sm">
          <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 bg-red-50">
          <div className="w-20 h-20 mb-4 rounded-3xl bg-red-100 flex items-center justify-center text-red-500 shadow-sm border-2 border-red-200">
            <Loader2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black mb-2 text-slate-800">Gagal Memuat Diagram!</h3>
          <p className="text-slate-600 font-medium text-base">
            Tidak dapat memuat {diagram.filename} dari penyimpanan.
          </p>
        </div>
      )}

      <TransformWrapper
        initialScale={1}
        centerOnInit={true}
      >
        {(utils) => (
          <>
            <Toolbar 
              utils={utils} 
              onDownload={handleDownload} 
              onToggleFullscreen={toggleFullscreen}
              isFullscreen={isFullscreen}
            />
            <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
              <img 
                src={svgUrl}
                alt={diagram.title}
                draggable={false}
                style={{ colorScheme: 'light' }}
                className="max-w-none bg-white cursor-grab active:cursor-grabbing block"
                onLoad={() => {
                  setIsLoading(false);
                  utils.centerView(1, 0); // Re-center immediately without animation once loaded
                }}
                onError={() => {
                  setHasError(true);
                  setIsLoading(false);
                }}
              />
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
};

export default DiagramViewer;
