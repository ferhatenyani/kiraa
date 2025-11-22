import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal } from 'lucide-react';
import ItemCard from '../components/ItemCard';
import CategoryCard from '../components/CategoryCard';
import { categories, items } from '../data/mockData';

const Categories = () => {
  const { categorySlug } = useParams();
  const [sortBy, setSortBy] = useState('recent');
  const [priceRange, setPriceRange] = useState('all');

  // Filter items by category if categorySlug is provided
  const filteredItems = useMemo(() => {
    let filtered = categorySlug
      ? items.filter((item) => item.category === categorySlug)
      : items;

    // Sort
    if (sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.pricePerDay - a.pricePerDay);
    }

    // Filter by price range
    if (priceRange === 'low') {
      filtered = filtered.filter((item) => item.pricePerDay < 20);
    } else if (priceRange === 'medium') {
      filtered = filtered.filter((item) => item.pricePerDay >= 20 && item.pricePerDay < 40);
    } else if (priceRange === 'high') {
      filtered = filtered.filter((item) => item.pricePerDay >= 40);
    }

    return filtered;
  }, [categorySlug, sortBy, priceRange]);

  const currentCategory = categories.find((cat) => cat.slug === categorySlug);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-clamp-lg py-clamp-3xl">
        {/* Header */}
        <motion.div
          className="mb-clamp-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-clamp-4xl font-bold text-gray-900 mb-clamp-md">
            {currentCategory ? currentCategory.name : 'Toutes les catégories'}
          </h1>
          <p className="text-clamp-lg text-gray-600">
            {filteredItems.length} article{filteredItems.length > 1 ? 's' : ''} disponible
            {filteredItems.length > 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Show all categories if no specific category selected */}
        {!categorySlug && (
          <motion.div
            className="mb-clamp-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-clamp-2xl font-bold text-gray-900 mb-clamp-xl">
              Explorer par catégorie
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-clamp-lg mb-clamp-3xl">
              {categories.map((category, index) => (
                <CategoryCard key={category.id} category={category} index={index} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Filters Bar */}
        <motion.div
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-clamp-lg mb-clamp-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-wrap items-center gap-clamp-lg">
            <div className="flex items-center gap-2 text-gray-700">
              <SlidersHorizontal size={20} className="text-primary-600" />
              <span className="text-clamp-sm font-semibold">Filtres</span>
            </div>

            {/* Sort By */}
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-clamp-sm border border-gray-300 rounded-xl px-clamp-md py-clamp-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="recent">Plus récents</option>
                <option value="price-low">Prix croissant</option>
                <option value="price-high">Prix décroissant</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="flex items-center gap-2">
              <span className="text-clamp-sm text-gray-600">Prix:</span>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="text-clamp-sm border border-gray-300 rounded-xl px-clamp-md py-clamp-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="all">Tous</option>
                <option value="low">Moins de 20€</option>
                <option value="medium">20€ - 40€</option>
                <option value="high">Plus de 40€</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-clamp-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="text-center py-clamp-4xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-clamp-xl text-gray-500">
              Aucun article trouvé avec ces filtres
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Categories;
