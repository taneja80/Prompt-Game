import React, { useState } from 'react';
import { type Lesson } from '../types';
import PromptChallenge from './PromptChallenge';
import { ChevronDownIcon, CheckCircleIcon, LightbulbIcon } from './icons';

interface LessonAccordionProps {
  lesson: Lesson;
  isCompleted: boolean;
  onCompleteLesson: () => void;
}

const LessonAccordion: React.FC<LessonAccordionProps> = ({ lesson, isCompleted, onCompleteLesson }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-700 rounded-lg bg-brand-primary overflow-hidden">
      <button
        className="w-full flex justify-between items-center p-5 text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center space-x-4">
          {isCompleted ? (
            <CheckCircleIcon className="text-brand-accent h-6 w-6" />
          ) : (
             <div className="w-6 h-6 border-2 border-brand-subtle rounded-full" />
          )}
          <span className="text-lg font-semibold text-white">{lesson.title}</span>
        </div>
        <div className="flex items-center space-x-4">
           <span className="text-brand-accent font-bold">{lesson.points} PTS</span>
           <ChevronDownIcon className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      {isOpen && (
        <div className="p-5 border-t border-gray-700">
          <div className="prose prose-invert max-w-none text-brand-text mb-6">{lesson.explanation}</div>
          
          {lesson.tips && lesson.tips.length > 0 && (
            <div className="bg-yellow-900/30 border border-yellow-600/50 p-4 rounded-lg mb-6">
                <h4 className="flex items-center font-semibold text-yellow-300 mb-2">
                    <LightbulbIcon className="h-5 w-5 mr-2" />
                    Keep in mind
                </h4>
                <ul className="list-disc list-inside space-y-1 text-yellow-200/90 text-sm">
                    {lesson.tips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                    ))}
                </ul>
            </div>
          )}

          <h3 className="text-xl font-bold mb-3 text-brand-accent">Examples</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-brand-secondary p-4 rounded-lg border border-red-500/50">
                <h4 className="font-semibold text-red-400 mb-2">Bad Prompt</h4>
                <p className="text-sm text-brand-subtle mb-3">{lesson.badExample.description}</p>
                <pre className="bg-brand-primary p-3 rounded text-sm whitespace-pre-wrap font-mono"><code>{lesson.badExample.prompt}</code></pre>
            </div>
            <div className="bg-brand-secondary p-4 rounded-lg border border-green-500/50">
                <h4 className="font-semibold text-green-400 mb-2">Good Prompt</h4>
                <p className="text-sm text-brand-subtle mb-3">{lesson.goodExample.description}</p>
                <pre className="bg-brand-primary p-3 rounded text-sm whitespace-pre-wrap font-mono"><code>{lesson.goodExample.prompt}</code></pre>
            </div>
          </div>

          <PromptChallenge 
            challenge={lesson.challenge} 
            isCompleted={isCompleted} 
            onComplete={onCompleteLesson}
          />
        </div>
      )}
    </div>
  );
};

export default LessonAccordion;