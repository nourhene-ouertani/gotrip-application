import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import {
  MapPin, Star, Cloud, Heart, ArrowLeft, Clock,
  ThermometerSun, Calendar,
} from 'lucide-react';
import { getDestination, Destination } from '../data/destinations';
import { hotelsByCity, activitiesByCity } from '../data/aiData';
import { useAuth } from '../contexts/AuthContext';
import { SavedDB } from '../services/db';
import { fetchWeather, WeatherInfo } from '../services/weather';

const pinIcon = (emoji: string, color: string) =>
  L.divIcon({
    html: `<div style="background: ${color}; width: 36px; height: 36px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.3);"><span style="transform: rotate(45deg); font-size: 16px;">${emoji}</span></div>`,
    className: 'custom-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });

export default function CityDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'hotels' | 'activities'>('overview');

  useEffect(() => {
    if (id) {
      const dest = getDestination(id);
      if (dest) {
        setDestination(dest);
        fetchWeather(dest.lat, dest.lng).then(setWeather);
      }
    }
  }, [id]);

  useEffect(() => {
    if (user && id) {
      SavedDB.list(user.id).then(list => setSaved(list.some(s => s.destinationId === id)));
    }
  }, [user, id]);

  const toggleSave = async () => {
    if (!user || !id) return;
    const isSaved = await SavedDB.toggle(user.id, id);
    setSaved(isSaved);
  };

  if (!destination) return (
    <div className="min-h-screen bg-white flex items-center justify-center text-slate-900">
      <div className="w-12 h-12 rounded-full border-4 border-teal-500 border-t-transparent animate-spin" />
    </div>
  );

  const hotels = hotelsByCity[destination.id] || [];
  const activities = activitiesByCity[destination.id] || [];

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Hero Image */}
      <div className="relative h-[50vh] overflow-hidden">
        <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur text-slate-900 font-medium shadow-lg hover:bg-white transition group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 text-white/90 mb-2">
              <MapPin className="w-4 h-4" /> {destination.country}
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 drop-shadow-lg">{destination.name}</h1>
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {destination.rating}
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-sm font-bold">
                {'$'.repeat(destination.priceLevel)} Price Level
              </div>
              {weather && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-sm font-bold">
                  <ThermometerSun className="w-4 h-4" /> {weather.temp}°C
                </div>
              )}
              <button
                onClick={toggleSave}
                className={`ml-auto px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition shadow-lg ${
                  saved ? 'bg-pink-500 text-white' : 'bg-white text-slate-900 hover:bg-gray-100'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} /> {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'hotels', label: 'Hotels' },
            { id: 'activities', label: 'Activities' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">About {destination.name}</h2>
                <p className="text-gray-600 text-lg leading-relaxed">{destination.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {destination.tags.map(t => (
                    <span key={t} className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-medium border border-teal-100">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Explore highlights</h2>
                <p className="text-gray-500 text-sm mb-6">Top places to visit — click the map pins for details</p>
                <div className="grid md:grid-cols-2 gap-4">
                  {destination.highlights.map(h => (
                    <div key={h.name} className="p-4 rounded-xl bg-slate-50 border border-gray-100">
                      <div className="text-2xl mb-2">{h.icon}</div>
                      <h3 className="font-bold text-slate-900">{h.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{h.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="bg-white rounded-2xl overflow-hidden h-[400px] border border-gray-100 shadow-sm">
                <MapContainer center={[destination.lat, destination.lng]} zoom={13} style={{ height: '100%', width: '100%' }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[destination.lat, destination.lng]} icon={pinIcon('📍', '#f97316')}>
                    <Popup><div className="text-slate-900 font-bold">{destination.name}</div></Popup>
                  </Marker>
                  {destination.highlights.map(h => (
                    <Marker key={h.name} position={[h.lat, h.lng]} icon={pinIcon(h.icon, '#ec4899')}>
                      <Popup><div className="text-slate-900 font-bold">{h.icon} {h.name}</div></Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Info Box */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Quick Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Price level</span>
                    <span className="text-slate-900 font-bold text-lg">{'$'.repeat(destination.priceLevel)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Rating</span>
                    <span className="text-slate-900 font-bold flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {destination.rating}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Highlights</span>
                    <span className="text-slate-900 font-bold">{destination.highlights.length} places</span>
                  </div>
                </div>
              </div>

              {/* Best Months */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-500" /> Best months to visit
                </h3>
                <div className="flex flex-wrap gap-2">
                  {destination.bestMonths.map(m => (
                    <span key={m} className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-sm font-medium border border-orange-100">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weather */}
              {weather && (
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-sky-500" /> Live weather
                  </h3>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-5xl">{weather.icon}</span>
                    <div>
                      <div className="text-3xl font-black text-slate-900">{weather.temp}°</div>
                      <div className="text-sky-600 font-medium">{weather.description}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-sm text-slate-600 mb-6">
                    <div className="bg-slate-50 rounded-lg p-2 text-center border border-gray-100">
                      <div className="text-xs text-gray-400">Feels</div>
                      <div className="font-bold text-slate-900">{weather.feelsLike}°</div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2 text-center border border-gray-100">
                      <div className="text-xs text-gray-400">Humidity</div>
                      <div className="font-bold text-slate-900">{weather.humidity}%</div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2 text-center border border-gray-100">
                      <div className="text-xs text-gray-400">Wind</div>
                      <div className="font-bold text-slate-900">{weather.wind}</div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="text-xs font-bold text-sky-600 mb-3">4-day forecast</div>
                    <div className="space-y-2">
                      {weather.forecast.map(f => (
                        <div key={f.day} className="flex items-center justify-between bg-slate-50 rounded-lg p-2 border border-gray-100">
                          <span className="text-slate-600 text-sm">{f.day}</span>
                          <span className="text-lg">{f.icon}</span>
                          <div className="text-right">
                            <span className="font-bold text-slate-900 text-sm">{f.max}°</span>
                            <span className="text-gray-400 text-xs ml-1">{f.min}°</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Travel Tips - Fixed position */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
                <h3 className="font-bold text-slate-900 mb-4">Travel tips</h3>
                <div className="space-y-3">
                  {[
                    { icon: '📱', text: 'Download offline maps before you go' },
                    { icon: '💱', text: 'Check currency & card acceptance' },
                    { icon: '🏥', text: 'Pack a small first-aid kit' },
                    { icon: '📷', text: 'Best photos during golden hour' },
                    { icon: '💬', text: 'Learn 5 phrases in local language' },
                  ].map((tip, i) => (
                    <div key={i} className="flex items-start gap-3 bg-slate-50 rounded-lg p-3 border border-gray-100">
                      <span className="text-xl">{tip.icon}</span>
                      <span className="text-sm text-slate-600">{tip.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hotels' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotels.map(h => (
              <div key={h.id} className="bg-white rounded-2xl overflow-hidden card-lift border border-gray-100 shadow-sm">
                <div className="relative h-48">
                  <img src={h.image} alt={h.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-bold text-slate-900 shadow-sm">
                    {'⭐'.repeat(h.stars)}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{h.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{h.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black text-teal-600">${h.pricePerNight}</span>
                      <span className="text-gray-400 text-xs"> /night</span>
                    </div>
                    <span className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {h.distanceToCenter}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'activities' && (
          <div className="grid md:grid-cols-2 gap-6">
            {activities.map(a => (
              <div key={a.id} className="bg-white rounded-2xl overflow-hidden flex card-lift border border-gray-100 shadow-sm">
                <img src={a.image} alt={a.name} className="w-32 h-full object-cover" />
                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-slate-900">{a.name}</h3>
                    <span className="text-teal-600 font-bold text-sm">${a.price}</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">{a.description}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {a.durationHours}h</span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 capitalize">{a.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
