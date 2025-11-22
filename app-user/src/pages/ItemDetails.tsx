import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Euro, Calendar, ArrowLeft, MessageCircle, User, CheckCircle } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { items, renterProfiles } from '../data/mockData';
import DateRangePicker from '../components/DateRangePicker';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon issue
const defaultIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const ItemDetails = () => {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const item = items.find((i) => i.id === itemId);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  // Find renter profile based on owner name
  const renterProfile = renterProfiles.find((r) => r.name === item?.owner.name);

  const handleRentRequest = () => {
    if (!startDate || !endDate) {
      alert('Veuillez sélectionner les dates de location');
      return;
    }

    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = days * (item?.pricePerDay || 0);

    alert(
      `Demande de location envoyée !\n\n` +
      `Du : ${startDate.toLocaleDateString('fr-FR')}\n` +
      `Au : ${endDate.toLocaleDateString('fr-FR')}\n` +
      `Durée : ${days} jour(s)\n` +
      `Prix total : ${totalPrice}€`
    );
  };

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-clamp-3xl font-bold text-gray-900 mb-clamp-lg">
            Article non trouvé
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
      <div className="max-w-7xl mx-auto px-clamp-lg py-clamp-2xl">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-clamp-3xl">
          {/* Left Column - Image & Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200">
              <div className="aspect-[4/3] relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                {!item.available && (
                  <div className="absolute top-0 left-0 right-0 bottom-0 bg-black/60 flex items-center justify-center">
                    <span className="bg-white text-gray-900 px-clamp-xl py-clamp-md rounded-2xl font-bold text-clamp-lg">
                      Non disponible
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Map */}
            <div className="mt-clamp-2xl bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200">
              <div className="p-clamp-lg border-b border-gray-200">
                <h3 className="text-clamp-xl font-bold text-gray-900 flex items-center gap-2">
                  <MapPin size={24} className="text-primary-600" />
                  Localisation
                </h3>
              </div>
              <div className="h-80">
                <MapContainer
                  center={item.coordinates}
                  zoom={13}
                  style={{ height: '100%', width: '100%' }}
                  scrollWheelZoom={false}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={item.coordinates} icon={defaultIcon}>
                    <Popup>{item.location}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-clamp-2xl">
              {/* Category Badge */}
              <div className="inline-block bg-primary-100 text-primary-700 px-clamp-lg py-clamp-sm rounded-xl text-clamp-sm font-semibold mb-clamp-lg">
                {item.categoryName}
              </div>

              {/* Title */}
              <h1 className="text-clamp-4xl font-bold text-gray-900 mb-clamp-lg">
                {item.title}
              </h1>

              {/* Location */}
              <div className="flex items-center gap-2 text-gray-600 mb-clamp-2xl">
                <MapPin size={20} className="text-primary-600" />
                <span className="text-clamp-base">{item.location}</span>
              </div>

              {/* Price */}
              <div className="bg-primary-50 rounded-2xl p-clamp-xl mb-clamp-2xl border-2 border-primary-200">
                <div className="flex items-baseline gap-2">
                  <span className="text-clamp-4xl font-bold text-primary-600">
                    {item.pricePerDay}
                  </span>
                  <Euro size={28} className="text-primary-600" />
                  <span className="text-clamp-base text-gray-600">/jour</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-clamp-2xl">
                <h3 className="text-clamp-xl font-bold text-gray-900 mb-clamp-md">
                  Description
                </h3>
                <p className="text-clamp-base text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Availability */}
              <div className="mb-clamp-2xl">
                <h3 className="text-clamp-xl font-bold text-gray-900 mb-clamp-md flex items-center gap-2">
                  <Calendar size={20} className="text-primary-600" />
                  Disponibilité
                </h3>
                <div
                  className={`inline-flex items-center gap-2 px-clamp-lg py-clamp-sm rounded-xl font-semibold ${
                    item.available
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      item.available ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                  <span className="text-clamp-sm">
                    {item.available ? 'Disponible' : 'Non disponible'}
                  </span>
                </div>
              </div>

              {/* Date Selection */}
              <div className="border-t border-gray-200 pt-clamp-2xl mb-clamp-2xl">
                <h3 className="text-clamp-xl font-bold text-gray-900 mb-clamp-md flex items-center gap-2">
                  <Calendar size={20} className="text-primary-600" />
                  Sélectionner les dates
                </h3>
                <DateRangePicker
                  startDate={startDate}
                  endDate={endDate}
                  onStartDateChange={setStartDate}
                  onEndDateChange={setEndDate}
                  placeholder="Du ... au ..."
                />
                {startDate && endDate && (
                  <div className="mt-clamp-md p-clamp-md bg-primary-50 rounded-xl border border-primary-200">
                    <p className="text-clamp-sm text-gray-700">
                      <span className="font-semibold">Durée :</span>{' '}
                      {Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))} jour(s)
                    </p>
                    <p className="text-clamp-sm text-gray-700">
                      <span className="font-semibold">Prix total :</span>{' '}
                      {Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) * item.pricePerDay}€
                    </p>
                  </div>
                )}
              </div>

              {/* Owner */}
              <div className="border-t border-gray-200 pt-clamp-2xl mb-clamp-2xl">
                <h3 className="text-clamp-xl font-bold text-gray-900 mb-clamp-lg">
                  Propriétaire
                </h3>
                <button
                  onClick={() => renterProfile && navigate(`/profile/renter/${renterProfile.id}`)}
                  className="flex items-center gap-clamp-lg w-full hover:bg-gray-50 p-clamp-md rounded-2xl transition-colors"
                >
                  <div className="relative">
                    <img
                      src={item.owner.avatar}
                      alt={item.owner.name}
                      className="w-16 h-16 rounded-full border-4 border-primary-100"
                    />
                    {renterProfile?.verified && (
                      <div className="absolute bottom-0 right-0 bg-primary-600 rounded-full p-1">
                        <CheckCircle size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-clamp-lg font-semibold text-gray-900">
                      {item.owner.name}
                    </p>
                    <p className="text-clamp-sm text-gray-500">
                      {renterProfile ? `Membre depuis ${renterProfile.memberSince}` : 'Membre Kiraa'}
                    </p>
                    {renterProfile && (
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-clamp-sm font-semibold text-gray-700">
                          {renterProfile.rating.toFixed(1)}
                        </span>
                        <span className="text-clamp-sm text-gray-500">
                          ({renterProfile.totalReviews} avis)
                        </span>
                      </div>
                    )}
                  </div>
                  <User size={20} className="text-gray-400" />
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-clamp-md">
                <motion.button
                  onClick={handleRentRequest}
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-clamp-lg rounded-2xl transition-colors duration-300 flex items-center justify-center gap-2 text-clamp-base disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={item.available ? { scale: 1.02 } : {}}
                  whileTap={item.available ? { scale: 0.98 } : {}}
                  disabled={!item.available}
                >
                  <CheckCircle size={20} />
                  {item.available ? 'Demander à louer' : 'Non disponible'}
                </motion.button>

                <motion.button
                  onClick={() => navigate('/messages')}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-clamp-lg rounded-2xl transition-colors duration-300 flex items-center justify-center gap-2 text-clamp-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle size={20} />
                  Contacter le propriétaire
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
