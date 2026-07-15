import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';

const DiagramCard = ({ diagram }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", bounce: 0.5 }}
      className="group relative flex flex-col bg-white border-4 border-slate-200 hover:border-blue-400 rounded-3xl overflow-hidden shadow-[0_6px_0_0_rgba(226,232,240,1)] hover:shadow-[0_12px_0_0_#669df6] transition-all cursor-pointer h-full"
    >
      <div className="aspect-video bg-blue-50 flex items-center justify-center p-6 border-b-4 border-slate-100 group-hover:border-blue-100 transition-colors">
        <div className="w-20 h-20 rounded-2xl bg-blue-200 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-sm">
          <ImageIcon className="w-10 h-10" />
        </div>
      </div>
      
      <div className="flex flex-col flex-1 p-6 bg-white">
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1.5 text-xs font-black text-teal-700 bg-teal-100 rounded-2xl border-2 border-teal-200 uppercase tracking-widest">
            {diagram.category}
          </span>
        </div>
        
        <h3 className="text-xl font-extrabold text-slate-800 mb-2 line-clamp-2">
          {diagram.title}
        </h3>
        
        <p className="text-sm text-slate-600 mb-6 line-clamp-2 flex-1 font-medium">
          {diagram.description}
        </p>
        
        <div className="mt-auto">
          <Link 
            to={`/diagrams/${diagram.id}`}
            className="inline-flex items-center justify-center w-full px-4 py-3 text-sm font-bold text-white bg-slate-800 rounded-2xl group-hover:bg-blue-500 transition-colors shadow-[0_4px_0_0_#1e293b] group-hover:shadow-[0_4px_0_0_#1967d2] active:shadow-none active:translate-y-1 before:absolute before:inset-0"
          >
            Lihat Diagram
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default DiagramCard;
