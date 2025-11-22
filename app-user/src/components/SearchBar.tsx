import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import DateRangePicker from './DateRangePicker';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const handleSearch = () => {
    console.log('Search:', { searchQuery, location, startDate, endDate });
  };

  return (
    <motion.div
      className="bg-white rounded-3xl shadow-2xl p-clamp-lg lg:p-clamp-xl border border-gray-100"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-clamp-lg">
        {/* Search Input */}
        <div className="flex items-center gap-clamp-sm border-b md:border-b-0 md:border-r border-gray-200 pb-clamp-md md:pb-0 md:pr-clamp-lg">
          <Search size={20} className="text-primary-600 flex-shrink-0" />
          <div className="flex-1">
            <label className="block text-clamp-xs font-semibold text-gray-700 mb-1">
              Que cherchez-vous ?
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ex: perceuse, tente..."
              className="w-full text-clamp-sm text-gray-900 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Location Input */}
        <div className="flex items-center gap-clamp-sm border-b md:border-b-0 lg:border-r border-gray-200 pb-clamp-md md:pb-0 lg:pr-clamp-lg">
          <MapPin size={20} className="text-primary-600 flex-shrink-0" />
          <div className="flex-1">
            <label className="block text-clamp-xs font-semibold text-gray-700 mb-1">
              Où ?
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Paris, Lyon..."
              className="w-full text-clamp-sm text-gray-900 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Date Range Picker */}
        <div className="flex-1">
          <label className="block text-clamp-xs font-semibold text-gray-700 mb-2">
            Quand ?
          </label>
          <DateRangePicker
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            placeholder="Sélectionner les dates"
            className="w-full"
          />
        </div>
      </div>

      {/* Search Button */}
      <motion.button
        onClick={handleSearch}
        className="w-full mt-clamp-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold py-clamp-md rounded-2xl transition-colors duration-300 flex items-center justify-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Search size={20} />
        <span className="text-clamp-base">Rechercher</span>
      </motion.button>
    </motion.div>
  );
};

export default SearchBar;
