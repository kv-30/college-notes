import { createContext, useContext, useState, useEffect } from 'react';

const StudyMaterialsContext = createContext();

export const StudyMaterialsProvider = ({ children }) => {
  const [materials, setMaterials] = useState(() => {
    const savedMaterials = localStorage.getItem('studyMaterials');
    return savedMaterials ? JSON.parse(savedMaterials) : {};
  });

  useEffect(() => {
    localStorage.setItem('studyMaterials', JSON.stringify(materials));
  }, [materials]);

  const addMaterial = (departmentId, subjectId, material) => {
    setMaterials(prev => {
      const key = `${departmentId}-${subjectId}`;
      const existingMaterials = prev[key] || [];
      return {
        ...prev,
        [key]: [...existingMaterials, { ...material, id: Date.now() }]
      };
    });
  };

  const deleteMaterial = (departmentId, subjectId, materialId) => {
    setMaterials(prev => {
      const key = `${departmentId}-${subjectId}`;
      const existingMaterials = prev[key] || [];
      return {
        ...prev,
        [key]: existingMaterials.filter(m => m.id !== materialId)
      };
    });
  };

  const getMaterials = (departmentId, subjectId) => {
    const key = `${departmentId}-${subjectId}`;
    return materials[key] || [];
  };

  return (
    <StudyMaterialsContext.Provider value={{ materials, addMaterial, deleteMaterial, getMaterials }}>
      {children}
    </StudyMaterialsContext.Provider>
  );
};

export const useStudyMaterials = () => {
  const context = useContext(StudyMaterialsContext);
  if (!context) {
    throw new Error('useStudyMaterials must be used within a StudyMaterialsProvider');
  }
  return context;
}; 