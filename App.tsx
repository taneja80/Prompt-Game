
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ModuleView from './components/ModuleView';
import { MODULES } from './constants';
import { type Module } from './types';

export default function App(): React.ReactElement {
  const [currentModuleId, setCurrentModuleId] = useState<string>(MODULES[0].id);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [totalPoints, setTotalPoints] = useState<number>(0);

  const handleSelectModule = (moduleId: string): void => {
    setCurrentModuleId(moduleId);
  };

  const handleCompleteLesson = (lessonId: string, points: number): void => {
    if (!completedLessons.has(lessonId)) {
      setCompletedLessons(prev => new Set(prev).add(lessonId));
      setTotalPoints(prev => prev + points);
    }
  };

  const currentModule = useMemo((): Module | undefined => {
    return MODULES.find(m => m.id === currentModuleId);
  }, [currentModuleId]);

  return (
    <div className="min-h-screen font-sans">
      <div className="md:grid md:grid-cols-[280px_1fr] min-h-screen">
        <Sidebar
          currentModuleId={currentModuleId}
          onSelectModule={handleSelectModule}
        />
        <main className="bg-brand-secondary p-4 sm:p-6 lg:p-8 flex flex-col">
          <Header totalPoints={totalPoints} />
          {currentModule ? (
            <ModuleView 
              module={currentModule} 
              completedLessons={completedLessons}
              onCompleteLesson={handleCompleteLesson}
            />
          ) : (
            <div className="flex-grow flex items-center justify-center">
                <p className="text-xl text-brand-subtle">Select a module to begin.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
