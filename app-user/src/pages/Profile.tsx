import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, MapPin, Calendar, Package, History, Settings } from 'lucide-react';
import { currentUser } from '../data/mockData';

type TabType = 'locations' | 'historique' | 'parametres';

const Profile = () => {
  const [activeTab, setActiveTab] = useState<TabType>('locations');

  const tabs = [
    { id: 'locations' as TabType, label: 'Mes locations', icon: Package },
    { id: 'historique' as TabType, label: 'Historique', icon: History },
    { id: 'parametres' as TabType, label: 'Paramètres', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-clamp-lg py-clamp-3xl">
        {/* Profile Header */}
        <motion.div
          className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden mb-clamp-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-primary-600 to-primary-800" />

          {/* Profile Info */}
          <div className="px-clamp-2xl pb-clamp-2xl">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-clamp-lg -mt-16">
              {/* Avatar */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-32 h-32 rounded-3xl border-6 border-white shadow-xl"
                />
                <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-3 border-white" />
              </motion.div>

              {/* User Details */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-clamp-3xl font-bold text-gray-900 mb-clamp-sm">
                  {currentUser.name}
                </h1>
                <p className="text-clamp-base text-gray-600 mb-clamp-lg">
                  Membre depuis {currentUser.memberSince}
                </p>

                <div className="flex flex-wrap gap-clamp-lg justify-center md:justify-start">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail size={18} className="text-primary-600" />
                    <span className="text-clamp-sm">{currentUser.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone size={18} className="text-primary-600" />
                    <span className="text-clamp-sm">{currentUser.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin size={18} className="text-primary-600" />
                    <span className="text-clamp-sm">{currentUser.location}</span>
                  </div>
                </div>
              </div>

              {/* Edit Button */}
              <motion.button
                className="bg-primary-600 hover:bg-primary-700 text-white px-clamp-xl py-clamp-md rounded-2xl font-semibold text-clamp-base transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Modifier le profil
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-clamp-2xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-fit px-clamp-xl py-clamp-lg flex items-center justify-center gap-2 relative transition-colors ${
                    isActive
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-clamp-base font-semibold whitespace-nowrap">
                    {tab.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeProfileTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-primary-600"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-xl border border-gray-200 p-clamp-2xl min-h-96"
          >
            {activeTab === 'locations' && (
              <div>
                <h2 className="text-clamp-2xl font-bold text-gray-900 mb-clamp-xl flex items-center gap-2">
                  <Package size={24} className="text-primary-600" />
                  Mes locations en cours
                </h2>
                <div className="text-center py-clamp-4xl">
                  <div className="w-24 h-24 mx-auto mb-clamp-lg bg-gray-100 rounded-full flex items-center justify-center">
                    <Package size={40} className="text-gray-400" />
                  </div>
                  <p className="text-clamp-lg text-gray-500 mb-clamp-md">
                    Aucune location en cours
                  </p>
                  <p className="text-clamp-base text-gray-400">
                    Vos locations actives apparaîtront ici
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'historique' && (
              <div>
                <h2 className="text-clamp-2xl font-bold text-gray-900 mb-clamp-xl flex items-center gap-2">
                  <History size={24} className="text-primary-600" />
                  Historique des locations
                </h2>
                <div className="space-y-clamp-lg">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="border border-gray-200 rounded-2xl p-clamp-lg hover:border-primary-300 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-clamp-sm">
                        <h3 className="text-clamp-lg font-semibold text-gray-900">
                          Location #{i}
                        </h3>
                        <span className="text-clamp-sm text-gray-500 flex items-center gap-1">
                          <Calendar size={16} />
                          Oct 2025
                        </span>
                      </div>
                      <p className="text-clamp-sm text-gray-600 mb-clamp-sm">
                        Article loué avec succès
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-clamp-sm font-semibold text-primary-600">
                          Terminée
                        </span>
                        <span className="text-clamp-base font-bold text-gray-900">
                          {25 + i * 10}€
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'parametres' && (
              <div>
                <h2 className="text-clamp-2xl font-bold text-gray-900 mb-clamp-xl flex items-center gap-2">
                  <Settings size={24} className="text-primary-600" />
                  Paramètres du compte
                </h2>
                <div className="space-y-clamp-xl">
                  {/* Notification Settings */}
                  <div className="border-b border-gray-200 pb-clamp-lg">
                    <h3 className="text-clamp-lg font-semibold text-gray-900 mb-clamp-lg">
                      Notifications
                    </h3>
                    <div className="space-y-clamp-md">
                      {['Nouvelles locations', 'Messages', 'Mises à jour'].map((item) => (
                        <label key={item} className="flex items-center justify-between cursor-pointer">
                          <span className="text-clamp-base text-gray-700">{item}</span>
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-5 h-5 text-primary-600 rounded cursor-pointer"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Privacy Settings */}
                  <div className="border-b border-gray-200 pb-clamp-lg">
                    <h3 className="text-clamp-lg font-semibold text-gray-900 mb-clamp-lg">
                      Confidentialité
                    </h3>
                    <div className="space-y-clamp-md">
                      {['Profil public', 'Afficher email', 'Afficher téléphone'].map((item) => (
                        <label key={item} className="flex items-center justify-between cursor-pointer">
                          <span className="text-clamp-base text-gray-700">{item}</span>
                          <input
                            type="checkbox"
                            defaultChecked={item === 'Profil public'}
                            className="w-5 h-5 text-primary-600 rounded cursor-pointer"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div>
                    <h3 className="text-clamp-lg font-semibold text-red-600 mb-clamp-lg">
                      Zone dangereuse
                    </h3>
                    <div className="space-y-clamp-md">
                      <button className="w-full text-left px-clamp-lg py-clamp-md bg-red-50 text-red-700 rounded-xl hover:bg-red-100 transition-colors font-medium">
                        Supprimer mon compte
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Profile;
