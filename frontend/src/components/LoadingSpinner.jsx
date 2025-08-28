import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="mb-4"
      >
        <CheckSquare className="w-12 h-12 text-blue-600" />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
          Loading Todo App
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Please wait while we set up your workspace...
        </p>
      </motion.div>

      {/* Loading dots animation */}
      <div className="flex space-x-1 mt-4">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: index * 0.2,
            }}
            className="w-2 h-2 bg-blue-600 rounded-full"
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingSpinner;