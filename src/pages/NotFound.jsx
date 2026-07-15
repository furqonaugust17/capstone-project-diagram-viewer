import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-4 text-center">
      <h1 className="text-9xl font-black text-slate-200 dark:text-slate-800">404</h1>
      <h2 className="text-3xl font-bold mt-4 mb-2">Page Not Found</h2>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8">
        The page or diagram you are looking for doesn't exist or has been moved.
      </p>
      <Link 
        to="/"
        className="inline-flex items-center px-6 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700 transition-colors"
      >
        <HomeIcon className="mr-2 w-4 h-4" />
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
