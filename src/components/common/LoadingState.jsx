import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <Loader2 className="h-12 w-12 text-blue-600 dark:text-blue-400 animate-spin mb-4" />
      <p className="text-gray-600 dark:text-gray-400 text-lg">Loading countries...</p>
      <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
        Fetching data from REST Countries API
      </p>
    </div>
  );
};

export default LoadingState;