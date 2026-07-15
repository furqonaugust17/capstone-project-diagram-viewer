import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { diagramService } from '../services/diagramService';
import DiagramCard from '../components/DiagramCard';
import SearchBar from '../components/SearchBar';

const DiagramList = () => {
  const [diagrams, setDiagrams] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [diagramsData, categoriesData] = await Promise.all([
          diagramService.getAllDiagrams(),
          diagramService.getCategories()
        ]);
        setDiagrams(diagramsData);
        setCategories(['All', ...categoriesData]);
      } catch (error) {
        console.error("Error fetching diagrams:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredDiagrams = diagrams.filter((diagram) => {
    const matchesSearch = 
      diagram.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      diagram.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || diagram.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 drop-shadow-sm">
          Dokumentasi AniDraw
        </h1>
        <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto">
          Eksplorasi arsitektur sistem, struktur database, dan alur aplikasi game edukasi kita!
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-12 items-start md:items-center justify-between bg-white p-4 rounded-3xl shadow-sm border-2 border-slate-100">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        
        <div className="flex gap-3 overflow-x-auto pb-2 w-full md:w-auto hide-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white shadow-[0_4px_0_0_#1967d2] -translate-y-1'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:-translate-y-1'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredDiagrams.length > 0 ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12"
        >
          {filteredDiagrams.map((diagram, index) => (
            <motion.div
              key={diagram.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05, type: "spring", bounce: 0.4 }}
            >
              <DiagramCard diagram={diagram} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-24 border-4 border-dashed border-slate-200 bg-white rounded-3xl">
          <h3 className="text-2xl font-extrabold text-slate-800 mb-2">Belum Ada Diagram!</h3>
          <p className="text-slate-500 font-medium text-lg">
            Coba ubah kata kunci pencarian atau filter kategori.
          </p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-6 px-8 py-3 bg-blue-100 text-blue-600 rounded-2xl font-bold hover:bg-blue-200 hover:-translate-y-1 transition-all duration-300"
          >
            Hapus Filter
          </button>
        </div>
      )}
    </div>
  );
};

export default DiagramList;
