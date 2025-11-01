
import React from 'react';
import { type Module } from '../types';
import LessonAccordion from './LessonAccordion';

interface ModuleViewProps {
  module: Module;
  completedLessons: Set<string>;
  onCompleteLesson: (lessonId: string, points: number) => void;
}

const ModuleView: React.FC<ModuleViewProps> = ({ module, completedLessons, onCompleteLesson }) => {
  return (
    <div className="flex-grow overflow-y-auto">
      <h2 className="text-3xl font-bold mb-2 text-white">{module.title}</h2>
      <p className="text-brand-subtle mb-6">Complete the lessons below to master this topic.</p>
      <div className="space-y-4">
        {module.lessons.map(lesson => (
          <LessonAccordion 
            key={lesson.id} 
            lesson={lesson} 
            isCompleted={completedLessons.has(lesson.id)}
            onCompleteLesson={() => onCompleteLesson(lesson.id, lesson.points)}
          />
        ))}
      </div>
    </div>
  );
};

export default ModuleView;
