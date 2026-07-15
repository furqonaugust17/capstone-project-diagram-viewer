import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import DiagramList from '../pages/DiagramList';
import DiagramDetail from '../pages/DiagramDetail';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/diagrams" element={<DiagramList />} />
      <Route path="/diagrams/:id" element={<DiagramDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
