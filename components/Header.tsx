
import React from 'react';
import { StarIcon } from './icons';

interface HeaderProps {
  totalPoints: number;
}

const Header: React.FC<HeaderProps> = ({ totalPoints }) => {
  return (
    <header className="flex items-center justify-between mb-6 pb-4 border-b border-gray-700">
      <h1 className="text-2xl sm:text-3xl font-bold text-white">
        Prompt Master
      </h1>
      <div className="flex items-center space-x-2 bg-brand-primary rounded-full px-4 py-2 text-lg font-semibold">
        <StarIcon className="text-yellow-400" />
        <span className="text-white">{totalPoints}</span>
      </div>
    </header>
  );
};

export default Header;
