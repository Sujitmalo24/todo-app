import React from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, Circle, List } from 'lucide-react';

const FilterBar = ({ 
  searchTerm, 
  setSearchTerm, 
  filter, 
  setFilter,
  stats 
}) => {
  const filterOptions = [
    { key: 'all', label: 'All', icon: List, count: stats.total },
    { key: 'pending', label: 'Pending', icon: Circle, count: stats.pending },
    { key: 'completed', label: 'Completed', icon: CheckCircle, count: stats.completed },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="card p-4 sm:p-6 mb-6 sm:mb-8"
    >
      {/* Mobile-first layout */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search todos..."
            className="input-field pl-9 sm:pl-10 text-sm sm:text-base py-2.5 sm:py-3 w-full"
          />
        </div>

        {/* Filter Buttons - Responsive grid */}
        <div className="grid grid-cols-3 gap-2 sm:flex sm:gap-3">
          {filterOptions.map(({ key, label, icon: Icon, count }) => (
            <motion.button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-2.5 sm:px-4 sm:py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm ${
                filter === key
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{label.charAt(0)}</span>
              <span className={`text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full min-w-[20px] sm:min-w-[24px] text-center ${
                filter === key
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
              }`}>
                {count}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default FilterBar;