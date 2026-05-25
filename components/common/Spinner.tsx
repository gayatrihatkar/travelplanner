import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-white p-8">
      <div className="w-16 h-16 border-4 border-t-4 border-gray-200 border-t-secondary rounded-full animate-spin mb-4"></div>
      <p className="text-xl font-semibold">Crafting your adventure...</p>
      <p className="text-gray-300">Finding the best options for you.</p>
    </div>
  );
};

export default Spinner;