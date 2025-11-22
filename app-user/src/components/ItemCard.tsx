import { Link } from 'react-router-dom';
import { MapPin, Euro } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Item } from '../data/mockData';

interface ItemCardProps {
  item: Item;
}

const ItemCard = ({ item }: ItemCardProps) => {
  return (
    <Link to={`/items/${item.id}`}>
      <motion.div
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 h-full"
        whileHover={{ y: -4 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
          {!item.available && (
            <div className="absolute top-0 left-0 right-0 bottom-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-900 px-clamp-lg py-clamp-sm rounded-lg font-semibold text-clamp-sm">
                Non disponible
              </span>
            </div>
          )}
          <div className="absolute top-3 right-3 bg-white px-clamp-md py-clamp-xs rounded-full text-clamp-xs font-semibold text-primary-600 shadow-md">
            {item.categoryName}
          </div>
        </div>

        {/* Content */}
        <div className="p-clamp-lg">
          <h3 className="text-clamp-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {item.title}
          </h3>

          <div className="flex items-center gap-1 text-gray-500 mb-3">
            <MapPin size={16} className="flex-shrink-0" />
            <span className="text-clamp-sm truncate">{item.location}</span>
          </div>

          <div className="flex items-center justify-between pt-clamp-md border-t border-gray-100">
            <div className="flex items-baseline gap-1">
              <span className="text-clamp-2xl font-bold text-primary-600">{item.pricePerDay}</span>
              <Euro size={18} className="text-primary-600" />
              <span className="text-clamp-xs text-gray-500">/jour</span>
            </div>

            <div className="flex items-center gap-2">
              <img
                src={item.owner.avatar}
                alt={item.owner.name}
                className="w-8 h-8 rounded-full border-2 border-primary-100"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ItemCard;
