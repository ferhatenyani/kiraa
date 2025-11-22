import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import type { Category } from '../data/mockData';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

const CategoryCard = ({ category, index = 0 }: CategoryCardProps) => {
  const Icon = (Icons as any)[category.icon] || Icons.Package;

  return (
    <Link to={`/categories/${category.slug}`}>
      <motion.div
        className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-clamp-lg hover:shadow-lg transition-all duration-300 border border-primary-200 cursor-pointer group"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex flex-col items-center text-center gap-clamp-sm">
          <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-300">
            <Icon size={32} className="text-primary-600 group-hover:text-white transition-colors duration-300" />
          </div>
          <span className="text-clamp-base font-semibold text-gray-900">{category.name}</span>
        </div>
      </motion.div>
    </Link>
  );
};

export default CategoryCard;
