import { diagrams } from '../data/diagrams';

// Simulating API calls
export const diagramService = {
  getAllDiagrams: async () => {
    // In the future, replace with real fetch:
    // const response = await fetch('/api/diagrams');
    // return response.json();
    return new Promise((resolve) => {
      setTimeout(() => resolve(diagrams), 500);
    });
  },

  getDiagramById: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const diagram = diagrams.find(d => d.id === id);
        if (diagram) {
          resolve(diagram);
        } else {
          reject(new Error("Diagram not found"));
        }
      }, 500);
    });
  },
  
  getCategories: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const categories = [...new Set(diagrams.map(d => d.category))];
        resolve(categories);
      }, 300);
    });
  }
};
