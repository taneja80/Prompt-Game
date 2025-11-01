import { type ReactElement } from 'react';

export interface Lesson {
  id: string;
  title: string;
  explanation: ReactElement;
  tips?: string[];
  goodExample: {
    prompt: string;
    description: string;
  };
  badExample: {
    prompt: string;
    description: string;
  };
  challenge: {
    task: string;
    starterPrompt?: string;
    evaluationCriteria: string;
  };
  points: number;
}

export interface Module {
  id:string;
  title: string;
  icon: ReactElement;
  lessons: Lesson[];
}