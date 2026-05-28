import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Search, MapPin, Star, Heart, Cloud, Filter,
  DollarSign, Compass, ThermometerSun,
} from 'lucide-react';
import { destinations } from '../data/destinations';
import { useAuth } from '../contexts/AuthContext';
import { SavedDB } from '../services/db';
import { fetchWeather, WeatherInfo } from '../services/weather';

// Fix Leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const customIcon = (emoji: string) =>
  L.divIcon({
    html: `<div style="background: linear-gradient(135deg, #6366f1, #ec4899); width: 40px; height: 40px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.3);"><span style="transform: rotate(45deg); font-size: 18px;">${emoji}</span></div>`,
    className: 'custom-marker',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 4, { duration: 1.5 });
  }, [lat, lng, map]);
  return null;
}

export default function Explore() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [priceFilter, setPriceFilter] = useState<number | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [weather, setWeather] = useState<Record<string, WeatherInfo>>({});
  const [focused, setFocused] = useState<{ lat: number; lng: number } | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    destinations.forEach(d => d.tags.forEach(t => set.add(t)));
    return Array.from(set);
  }, []);

  useEffect(() => {
    if (!user) return;
    SavedDB.list(user.id).then(list => setSaved(new Set(list.map(s => s.destinationId))));
  }, [user]);

  useEffect(() => {
    destinations.forEach(async d => {
      if (weather[d.id]) return;
      try {
        const w = await fetchWeather(d.lat, d.lng);
        setWeather(prev => ({ ...prev, [d.id]: w }));
      } catch {}
    });
  }, []);

  const toggleSave = async (id: string) => {
    if (!user) return;
    const isSaved = await SavedDB.toggle(user.id, id);
    setSaved(prev => {
      const next = new Set(prev);
      isSaved ? next.add(id) : next.delete(id);
      return next;
    });
  };

  const filtered = destinations.filter(d => {
    const matchesQuery = !query ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.country.toLowerCase().includes(query.toLowerCase());
    const matchesTag = !selectedTag || d.tags.includes(selectedTag);
    const matchesPrice = !priceFilter || d.priceLevel === priceFilter;
    return matchesQuery && matchesTag && matchesPrice;
  });

  return (
    <div className="min-h-screen">
      <div className="absolute inset-0 bg-aurora -z-10 opacity-40" />
      <div className="blob w-[400px] h-[400px] bg-teal-500 top-[10%] left-[5%] -z-10" />
      <div className="blob w-[400px] h-[400px] bg-pink-500 bottom-[10%] right-[5%] -z-10" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-xs text-teal-600 mb-3 border border-teal-100">
            <Compass className="w-3 h-3" /> Explore the world
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Discover destinations</h1>
          <p className="text-gray-600 mt-2 text-lg">Interactive maps, live weather and virtual exploration — all in one place.</p>
        </motion.div>

        {/* Search + filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-4 mb-6 shadow-lg border border-gray-100"
        >
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search destinations or countries..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              <div className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-50 border border-gray-200 text-xs text-slate-600 font-medium">
                <Filter className="w-3 h-3" /> Filter:
              </div>
              {[1, 2, 3].map(p => (
                <button
                  key={p}
                  onClick={() => setPriceFilter(priceFilter === p ? null : p)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition border ${
                    priceFilter === p 
                      ? 'bg-teal-500 text-white border-teal-500 shadow-md' 
                      : 'bg-white border-gray-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {'$'.repeat(p)} {p === 1 ? 'Budget' : p === 2 ? 'Mid' : 'Luxury'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-100">
            {allTags.map(t => (
              <button
                key={t}
                onClick={() => setSelectedTag(selectedTag === t ? null : t)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition border ${
                  selectedTag === t 
                    ? 'bg-teal-500 text-white border-teal-500 shadow-md' 
                    : 'bg-white border-gray-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden mb-8 relative"
          style={{ height: 420 }}
        >
          <div className="absolute top-3 left-3 z-[500] px-3 py-1.5 rounded-full glass-strong text-xs text-white font-medium flex items-center gap-2">
            <MapPin className="w-3 h-3 text-teal-400" />
            {filtered.length} destinations
          </div>
          <MapContainer
            center={[20, 0]}
            zoom={2}
            scrollWheelZoom
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filtered.map(d => (
              <Marker key={d.id} position={[d.lat, d.lng]} icon={customIcon('📍')}>
                <Popup>
                  <div className="min-w-[180px]">
                    <div className="font-bold text-white">{d.name}</div>
                    <div className="text-xs text-gray-300">{d.country}</div>
                    {weather[d.id] && (
                      <div className="mt-2 flex items-center gap-2 text-sm text-gray-200">
                        <span>{weather[d.id].icon}</span>
                        <span>{weather[d.id].temp}° — {weather[d.id].description}</span>
                      </div>
                    )}
                    <Link to={`/city/${d.id}`} className="mt-2 inline-block text-xs text-teal-300 hover:text-white font-medium">
                      View details →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
            {focused && <FlyTo lat={focused.lat} lng={focused.lng} />}
          </MapContainer>
        </motion.div>

        {/* Destination grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((d, i) => {
            const w = weather[d.id];
            return (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.3) }}
                className="card-lift bg-white rounded-2xl overflow-hidden group shadow-lg border border-gray-100"
                onMouseEnter={() => setFocused({ lat: d.lat, lng: d.lng })}
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                  <button
                    onClick={(e) => { e.preventDefault(); toggleSave(d.id); }}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full glass-strong flex items-center justify-center hover:scale-110 transition"
                  >
                    <Heart className={`w-4 h-4 transition ${saved.has(d.id) ? 'fill-pink-500 text-pink-500' : 'text-white'}`} />
                  </button>

                  <div className="absolute top-3 left-3 px-2 py-1 rounded-full glass-strong text-xs text-white font-medium flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {d.rating}
                  </div>

                  {w && (
                    <div className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full glass-strong flex items-center gap-1.5 text-xs text-white">
                      <ThermometerSun className="w-3 h-3 text-amber-400" />
                      {w.icon} {w.temp}°
                    </div>
                  )}
                </div>

                <div className="p-5 bg-white">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{d.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {d.country}
                      </p>
                    </div>
                    <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                      <DollarSign className="w-3 h-3" /> {'$'.repeat(d.priceLevel)}
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3">{d.tagline}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {d.tags.map(t => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-full bg-slate-100 border border-gray-200 text-slate-600">
                        {t}
                      </span>
                    ))}
                  </div>

                  {w && (
                    <div className="mb-4 p-3 rounded-xl bg-slate-50 border border-gray-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Cloud className="w-3.5 h-3.5 text-sky-500" />
                        <span className="text-xs text-slate-500 font-medium">4-day forecast</span>
                      </div>
                      <div className="flex gap-2">
                        {w.forecast.map(f => (
                          <div key={f.day} className="flex-1 text-center">
                            <div className="text-[10px] text-gray-400">{f.day}</div>
                            <div className="text-base my-0.5">{f.icon}</div>
                            <div className="text-[10px] text-slate-900 font-bold">{f.max}°</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Link
                    to={`/city/${d.id}`}
                    className="btn-glow w-full py-2.5 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-orange-500/30 transition"
                  >
                    Explore city <MapPin className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
