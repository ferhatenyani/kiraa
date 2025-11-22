import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import ItemCard from '../components/ItemCard';
import { categories, items } from '../data/mockData';

const rotatingMessages = [
  'Louez malin.',
  'Simplifiez vos projets.',
  'Partagez vos ressources.',
  'Économisez ensemble.',
];

const Home = () => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % rotatingMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-clamp-lg py-clamp-4xl">
          <div className="text-center mb-clamp-3xl">
            <motion.h1
              className="text-clamp-5xl font-bold text-white mb-clamp-lg"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Bienvenue sur Kiraa
            </motion.h1>

            {/* Rotating Messages */}
            <div className="h-16 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentMessageIndex}
                  className="text-clamp-2xl text-primary-100 font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {rotatingMessages[currentMessageIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Search Bar */}
          <SearchBar />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-clamp-4xl bg-gray-50">
        <div className="max-w-7xl mx-auto px-clamp-lg">
          <motion.div
            className="text-center mb-clamp-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-clamp-3xl font-bold text-gray-900 mb-clamp-md">
              Explorer par catégorie
            </h2>
            <p className="text-clamp-lg text-gray-600">
              Trouvez exactement ce dont vous avez besoin
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-clamp-lg">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="py-clamp-4xl bg-white">
        <div className="max-w-7xl mx-auto px-clamp-lg">
          <motion.div
            className="text-center mb-clamp-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-clamp-3xl font-bold text-gray-900 mb-clamp-md">
              Articles populaires
            </h2>
            <p className="text-clamp-lg text-gray-600">
              Découvrez les locations les plus demandées près de chez vous
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-clamp-xl">
            {items.slice(0, 8).map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-clamp-4xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-clamp-lg text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-clamp-4xl font-bold text-white mb-clamp-lg">
              Prêt à commencer ?
            </h2>
            <p className="text-clamp-xl text-primary-100 mb-clamp-2xl max-w-2xl mx-auto">
              Rejoignez des milliers d'utilisateurs qui partagent et louent en toute confiance
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-clamp-md">
              <motion.button
                className="bg-white text-primary-600 px-clamp-3xl py-clamp-lg rounded-2xl font-semibold text-clamp-lg hover:bg-gray-50 transition-colors duration-300 shadow-xl w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Découvrir plus
              </motion.button>
              <motion.button
                className="bg-transparent border-2 border-white text-white px-clamp-3xl py-clamp-lg rounded-2xl font-semibold text-clamp-lg hover:bg-white hover:text-primary-600 transition-colors duration-300 w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
