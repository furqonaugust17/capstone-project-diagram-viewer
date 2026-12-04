import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from '../pages/Landing';
import DocsHome from '../pages/DocsHome';
import DiagramList from '../pages/DiagramList';
import DiagramDetail from '../pages/DiagramDetail';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/docs" element={<DocsHome />} />
      <Route path="/diagrams" element={<DiagramList />} />
      <Route path="/diagrams/:id" element={<DiagramDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
