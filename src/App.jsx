import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F8FA] transition-colors duration-200">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto relative w-full flex flex-col">
          <div className="flex-1 flex flex-col">
            <AppRoutes />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}

export default App;
