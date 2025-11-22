import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Star,
  CheckCircle,
  MessageCircle,
  Calendar,
  Package,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { renterProfiles, items } from '../data/mockData';

const RenterProfile = () => {
  const { renterId } = useParams();
  const navigate = useNavigate();
  const renter = renterProfiles.find((r) => r.id === renterId);

  // Get items listed by this renter
  const renterItems = items.filter((item) => item.owner.name === renter?.name);

  if (!renter) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-clamp-3xl font-bold text-gray-900 mb-clamp-lg">
            Profil non trouvé
          </h2>
          <button
            onClick={() => navigate('/')}
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-clamp-lg py-clamp-2xl">
        {/* Back Button */}
        <motion.button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-clamp-xl transition-colors"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -4 }}
        >
          <ArrowLeft size={20} />
          <span className="text-clamp-base font-medium">Retour</span>
        </motion.button>

        {/* Profile Header */}
        <motion.div
          className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden mb-clamp-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Cover Banner */}
          <div className="h-32 bg-gradient-to-r from-primary-500 to-primary-700" />

          <div className="px-clamp-2xl pb-clamp-2xl">
            {/* Avatar & Basic Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-clamp-lg -mt-16 mb-clamp-xl">
              <div className="relative">
                <img
                  src={renter.avatar}
                  alt={renter.name}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-xl"
                />
                {renter.verified && (
                  <div className="absolute bottom-2 right-2 bg-primary-600 rounded-full p-1">
                    <ShieldCheck size={20} className="text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center sm:items-center gap-clamp-md mb-clamp-sm">
                  <h1 className="text-clamp-4xl font-bold text-gray-900">
                    {renter.name}
                  </h1>
                  {renter.verified && (
                    <span className="inline-flex items-center gap-1 bg-primary-100 text-primary-700 px-clamp-md py-clamp-xs rounded-xl text-clamp-sm font-semibold">
                      <CheckCircle size={16} />
                      Vérifié
                    </span>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row items-center sm:items-center gap-clamp-md text-gray-600 mb-clamp-md">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-primary-600" />
                    <span className="text-clamp-base">{renter.location}</span>
                  </div>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-primary-600" />
                    <span className="text-clamp-base">Membre depuis {renter.memberSince}</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center justify-center sm:justify-start gap-clamp-md">
                  <div className="flex items-center gap-1">
                    <Star size={20} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-clamp-xl font-bold text-gray-900">
                      {renter.rating.toFixed(1)}
                    </span>
                  </div>
                  <span className="text-clamp-base text-gray-600">
                    ({renter.totalReviews} avis)
                  </span>
                </div>
              </div>

              {/* Contact Button */}
              <motion.button
                onClick={() => navigate('/messages')}
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-clamp-2xl py-clamp-lg rounded-2xl transition-colors duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle size={20} />
                Contacter
              </motion.button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-clamp-lg mb-clamp-2xl">
              <div className="bg-gray-50 rounded-2xl p-clamp-lg text-center">
                <div className="flex items-center justify-center mb-clamp-sm">
                  <Package size={24} className="text-primary-600" />
                </div>
                <p className="text-clamp-2xl font-bold text-gray-900">
                  {renter.itemsListed}
                </p>
                <p className="text-clamp-sm text-gray-600">Articles</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-clamp-lg text-center">
                <div className="flex items-center justify-center mb-clamp-sm">
                  <CheckCircle size={24} className="text-green-600" />
                </div>
                <p className="text-clamp-2xl font-bold text-gray-900">
                  {renter.completedRentals}
                </p>
                <p className="text-clamp-sm text-gray-600">Locations</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-clamp-lg text-center">
                <div className="flex items-center justify-center mb-clamp-sm">
                  <Clock size={24} className="text-primary-600" />
                </div>
                <p className="text-clamp-base font-bold text-gray-900">
                  {renter.responseTime}
                </p>
                <p className="text-clamp-sm text-gray-600">Réponse</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-clamp-lg text-center">
                <div className="flex items-center justify-center mb-clamp-sm">
                  <Star size={24} className="text-yellow-500 fill-yellow-500" />
                </div>
                <p className="text-clamp-2xl font-bold text-gray-900">
                  {renter.rating.toFixed(1)}
                </p>
                <p className="text-clamp-sm text-gray-600">Note moyenne</p>
              </div>
            </div>

            {/* Bio */}
            <div className="border-t border-gray-200 pt-clamp-xl">
              <h2 className="text-clamp-xl font-bold text-gray-900 mb-clamp-md">
                À propos
              </h2>
              <p className="text-clamp-base text-gray-700 leading-relaxed">
                {renter.bio}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Items Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-clamp-2xl font-bold text-gray-900 mb-clamp-lg">
            Articles proposés par {renter.name.split(' ')[0]}
          </h2>

          {renterItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-clamp-xl">
              {renterItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                  onClick={() => navigate(`/items/${item.id}`)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="aspect-[4/3] relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    {!item.available && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="bg-white text-gray-900 px-clamp-lg py-clamp-sm rounded-xl font-bold text-clamp-sm">
                          Non disponible
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-clamp-lg">
                    <span className="inline-block bg-primary-100 text-primary-700 px-clamp-md py-clamp-xs rounded-lg text-clamp-xs font-semibold mb-clamp-sm">
                      {item.categoryName}
                    </span>
                    <h3 className="text-clamp-lg font-bold text-gray-900 mb-clamp-sm line-clamp-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between mt-clamp-md">
                      <div className="flex items-center gap-1">
                        <span className="text-clamp-xl font-bold text-primary-600">
                          {item.pricePerDay}€
                        </span>
                        <span className="text-clamp-sm text-gray-600">/jour</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin size={16} />
                        <span className="text-clamp-sm">{item.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-clamp-3xl text-center">
              <Package size={48} className="mx-auto mb-clamp-lg text-gray-400" />
              <p className="text-clamp-lg text-gray-600">
                Aucun article disponible pour le moment
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default RenterProfile;
