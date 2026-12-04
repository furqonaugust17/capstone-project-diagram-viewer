import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PawPrint, Image as ImageIcon } from 'lucide-react';

const DocsHome = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4 py-16 text-center overflow-hidden">
      
      {/* Playful background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-10 w-32 h-32 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
        className="relative z-10 max-w-3xl space-y-8"
      >
        <div className="flex justify-center mb-8">
          <div className="relative p-6 bg-gradient-to-br from-blue-400 to-blue-500 rounded-3xl shadow-xl shadow-blue-200 rotate-3 hover:rotate-6 transition-transform duration-300">
            <PawPrint className="w-20 h-20 text-white" />
            <div className="absolute -top-4 -right-4 p-3 bg-teal-400 rounded-2xl shadow-lg -rotate-12">
               <ImageIcon className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-800 drop-shadow-sm">
          Welcome to <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-pink-500">
            AniDraw Docs
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
          The interactive documentation hub for the Educational Animal Drawing Game. Explore our system architecture, ML pipeline, and user flows!
        </p>
        
        <div className="pt-10">
          <Link 
            to="/diagrams"
            className="inline-flex items-center px-10 py-5 text-xl font-extrabold text-white bg-teal-500 rounded-3xl hover:bg-teal-400 hover:-translate-y-2 transition-all duration-300 shadow-[0_8px_0_0_#14b8a6] hover:shadow-[0_12px_0_0_#14b8a6] active:shadow-[0_0_0_0_#14b8a6] active:translate-y-2"
          >
            Mulai Eksplorasi!
            <PawPrint className="ml-3 w-6 h-6" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default DocsHome;
