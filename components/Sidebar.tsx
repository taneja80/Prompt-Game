
import React from 'react';
import { MODULES } from '../constants';

interface SidebarProps {
  currentModuleId: string;
  onSelectModule: (moduleId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentModuleId, onSelectModule }) => {
  return (
    <aside className="bg-brand-primary p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center text-brand-primary font-bold text-2xl">
          P
        </div>
        <h2 className="text-xl font-bold text-white">Prompt Master</h2>
      </div>
      <nav className="flex-grow">
        <ul>
          {MODULES.map((module) => (
            <li key={module.id} className="mb-2">
              <button
                onClick={() => onSelectModule(module.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                  currentModuleId === module.id
                    ? 'bg-brand-accent text-brand-primary font-semibold'
                    : 'text-brand-subtle hover:bg-brand-secondary hover:text-white'
                }`}
              >
                {module.icon}
                <span>{module.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="text-xs text-brand-subtle mt-6">
        <p>&copy; {new Date().getFullYear()} Prompt Master</p>
        <p>Learn to write better prompts.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
