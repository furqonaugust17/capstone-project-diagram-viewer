import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft, Loader2, Copy, Check } from 'lucide-react';
import { diagramService } from '../services/diagramService';
import DiagramViewer from '../components/DiagramViewer';
import { motion } from 'framer-motion';

const DiagramDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [diagram, setDiagram] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [diagrams, setDiagrams] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [diagramData, allDiagrams] = await Promise.all([
          diagramService.getDiagramById(id),
          diagramService.getAllDiagrams()
        ]);
        setDiagram(diagramData);
        setDiagrams(allDiagrams);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (error || !diagram) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Diagram Not Found</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">{error || "The requested diagram does not exist."}</p>
        <button 
          onClick={() => navigate('/diagrams')}
          className="inline-flex items-center px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="mr-2 w-4 h-4" />
          Back to Diagrams
        </button>
      </div>
    );
  }

  // Calculate prev/next
  const currentIndex = diagrams.findIndex(d => d.id === id);
  const prevDiagram = currentIndex > 0 ? diagrams[currentIndex - 1] : null;
  const nextDiagram = currentIndex < diagrams.length - 1 ? diagrams[currentIndex + 1] : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8"
    >
      {/* Breadcrumbs & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-white p-4 rounded-3xl border-2 border-slate-100 shadow-sm">
        <nav className="flex text-sm font-bold text-slate-500" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/diagrams" className="hover:text-blue-500 transition-colors">
                Diagrams
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-5 h-5 mx-1 text-slate-400" />
                <span className="text-slate-800 font-extrabold truncate max-w-[200px] sm:max-w-none">
                  {diagram.title}
                </span>
              </div>
            </li>
          </ol>
        </nav>
        
        <button 
          onClick={handleCopyLink}
          className="inline-flex items-center px-4 py-2 text-sm font-bold text-slate-700 bg-slate-100 border-2 border-slate-200 rounded-2xl hover:bg-slate-200 hover:-translate-y-1 transition-all w-fit"
        >
          {copied ? <Check className="w-5 h-5 mr-2 text-teal-500" /> : <Copy className="w-5 h-5 mr-2 text-blue-500" />}
          {copied ? 'Tersalin!' : 'Salin Tautan'}
        </button>
      </div>

      {/* Header */}
      <div className="mb-10 text-center sm:text-left bg-gradient-to-r from-blue-100 to-yellow-100 p-8 rounded-3xl border-4 border-blue-200 shadow-sm relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full opacity-50 mix-blend-overlay"></div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4 relative z-10">
          <h1 className="text-3xl sm:text-5xl font-black text-slate-800 drop-shadow-sm">
            {diagram.title}
          </h1>
          <span className="px-4 py-1.5 text-sm font-black text-teal-700 bg-teal-200 border-2 border-teal-300 rounded-2xl uppercase tracking-wider w-fit">
            {diagram.category}
          </span>
        </div>
        <p className="text-lg sm:text-xl text-slate-700 font-medium max-w-3xl relative z-10">
          {diagram.description}
        </p>
      </div>

      {/* Viewer */}
      <div className="mb-12">
        <DiagramViewer diagram={diagram} />
      </div>

      {/* Explanations */}
      {diagram.sections && diagram.sections.length > 0 && (
        <div className="mb-16">
          <h2 className="text-3xl font-black text-slate-800 mb-8 text-center sm:text-left">Komponen Utama</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {diagram.sections.map((section, idx) => (
              <motion.div 
                whileHover={{ y: -5 }}
                key={idx} 
                className="p-6 bg-white border-4 border-slate-200 rounded-3xl shadow-[0_4px_0_0_rgba(226,232,240,1)] hover:border-teal-300 hover:shadow-[0_8px_0_0_#5eead4] transition-all"
              >
                <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center font-black text-xl mb-4">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-extrabold text-slate-800 mb-2">{section.title}</h3>
                <p className="text-slate-600 font-medium text-base">{section.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Prev / Next Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
        {prevDiagram ? (
          <Link 
            to={`/diagrams/${prevDiagram.id}`}
            className="flex flex-col p-6 rounded-3xl border-4 border-slate-200 hover:border-blue-400 bg-white hover:bg-blue-50 transition-all group shadow-[0_4px_0_0_rgba(226,232,240,1)] hover:shadow-[0_8px_0_0_#669df6] hover:-translate-y-1"
          >
            <span className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2 group-hover:text-blue-600">Sebelumnya</span>
            <span className="text-xl font-black text-slate-800 flex items-center">
              <ArrowLeft className="w-6 h-6 mr-3 text-blue-400 group-hover:-translate-x-1 transition-transform" />
              {prevDiagram.title}
            </span>
          </Link>
        ) : <div />}
        
        {nextDiagram && (
          <Link 
            to={`/diagrams/${nextDiagram.id}`}
            className="flex flex-col p-6 rounded-3xl border-4 border-slate-200 hover:border-teal-400 bg-white hover:bg-teal-50 transition-all group text-right items-end shadow-[0_4px_0_0_rgba(226,232,240,1)] hover:shadow-[0_8px_0_0_#2dd4bf] hover:-translate-y-1"
          >
            <span className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-2 group-hover:text-teal-700">Selanjutnya</span>
            <span className="text-xl font-black text-slate-800 flex items-center">
              {nextDiagram.title}
              <ChevronRight className="w-6 h-6 ml-3 text-teal-500 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        )}
      </div>
    </motion.div>
  );
};

export default DiagramDetail;
