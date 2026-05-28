import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, MapPin, Cloud, Heart, ArrowRight,
  Compass, Calendar, Star, Flame, Tag, Wand2, Clock,
  Globe2, Gem, Zap,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { destinations } from '../data/destinations';
import { SavedDB, TripsDB, Trip } from '../services/db';
import { fetchWeather, WeatherInfo } from '../services/weather';

export default function Home() {
  const { user } = useAuth();
  const [saved, setSaved] = useState<string[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [weather, setWeather] = useState<Record<string, WeatherInfo>>({});

  useEffect(() => {
    if (!user) return;
    SavedDB.list(user.id).then(s => setSaved(s.map(p => p.destinationId)));
    TripsDB.list(user.id).then(setTrips);

    destinations.slice(0, 6).forEach(async d => {
      try {
        const w = await fetchWeather(d.lat, d.lng);
        setWeather(prev => ({ ...prev, [d.id]: w }));
      } catch {}
    });
  }, [user]);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const trending = [...destinations].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const bonsPlans = destinations.filter(d => d.priceLevel === 1).slice(0, 4);
  const quickPicks = destinations.slice(0, 4);
  const newDestinations = destinations.slice(-4);

  return (
    <div className="min-h-screen relative bg-white">
      {/* Hero banner with photo */}
      <div className="relative overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=80"
          alt=""
          initial={{ scale: 1.1 }}
          animate={{ scale: [1.1, 1.05, 1.1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-orange-900/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(14,165,233,0.3),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="w-5 h-5 text-orange-300" />
              <span className="text-sm text-orange-300 font-medium">{greeting()}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, type: 'spring' }}
              >
                Welcome back,{' '}
              </motion.span>
              <motion.span
                className="gradient-text inline-block"
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: 0,
                }}
                transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 100 }}
              >
                {user?.name}
              </motion.span>
            </h1>
            <motion.p
              className="text-gray-200 mt-3 text-lg max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Your personal travel hub — trending destinations, AI planning and live weather, all in one place.
            </motion.p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/ai-planner"
                className="btn-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 shadow-xl shadow-orange-500/40 hover:scale-105 transition-all"
              >
                <Wand2 className="w-4 h-4" /> Plan a trip with AI
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold glass hover:bg-white/10 transition hover:scale-105"
              >
                <Compass className="w-4 h-4" /> Explore map
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-14">
        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-4 gap-4 -mt-20 relative z-10"
        >
          <Link to="/ai-planner" className="card-lift relative rounded-2xl p-5 group overflow-hidden bg-white border border-gray-100 shadow-lg hover:shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-orange-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 flex items-center justify-center shadow-lg shadow-orange-500/40">
                  <Wand2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-teal-400 to-orange-400 text-white font-bold">AI</span>
              </div>
              <h3 className="text-slate-900 font-bold text-sm">AI Planner</h3>
              <p className="text-gray-500 text-xs mt-1">Auto-generate trips</p>
            </div>
          </Link>

          <Link to="/explore" className="card-lift rounded-2xl p-5 group bg-white border border-gray-100 shadow-lg hover:shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-teal-500 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="text-slate-900 font-bold text-sm">Explore Map</h3>
            <p className="text-gray-500 text-xs mt-1">{destinations.length} destinations</p>
          </Link>

          <Link to="/planner" className="card-lift rounded-2xl p-5 group bg-white border border-gray-100 shadow-lg hover:shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-teal-500 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="text-slate-900 font-bold text-sm">My Trips</h3>
            <p className="text-gray-500 text-xs mt-1">{trips.length} planned</p>
          </Link>

          <Link to="/profile" className="card-lift rounded-2xl p-5 group bg-white border border-gray-100 shadow-lg hover:shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-teal-500 group-hover:translate-x-1 transition" />
            </div>
            <h3 className="text-slate-900 font-bold text-sm">Saved</h3>
            <p className="text-gray-500 text-xs mt-1">{saved.length} favorites</p>
          </Link>
        </motion.div>

        {/* Trending */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-xs text-orange-600 mb-2 border border-orange-100">
                <Flame className="w-3 h-3 text-orange-400" /> Hot right now
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Trending destinations</h2>
              <p className="text-gray-500 mt-1">The most-loved places by our community this month</p>
            </div>
            <Link to="/explore" className="text-sm text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-1">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {trending.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link to={`/city/${d.id}`} className="card-lift block relative h-72 rounded-2xl overflow-hidden group shadow-xl">
                  <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <div className="px-2 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-bold flex items-center gap-1">
                      <Flame className="w-3 h-3" /> #{i + 1}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur text-xs text-slate-900 font-semibold">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {d.rating}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-2xl font-bold text-white">{d.name}</h3>
                    <p className="text-sm text-white/80 flex items-center gap-1"><MapPin className="w-3 h-3" /> {d.country}</p>
                    <div className="mt-2 flex gap-1.5 flex-wrap">
                      {d.tags.slice(0, 2).map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 border border-white/20 text-white">{t}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Bons plans */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="relative rounded-3xl overflow-hidden bg-slate-50 border border-gray-100 p-8">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-xs text-emerald-600 mb-2 border border-emerald-100">
                  <Tag className="w-3 h-3" /> Budget-friendly
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Bons plans</h2>
                <p className="text-gray-500 mt-1">Incredible destinations that won't break the bank</p>
              </div>
              <div className="flex items-center gap-2">
                <Gem className="w-5 h-5 text-emerald-500" />
                <span className="text-emerald-600 font-semibold text-sm">From $45/night</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {bonsPlans.map((d, i) => (
                <motion.div key={d.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <Link to={`/city/${d.id}`} className="card-lift block relative h-60 rounded-2xl overflow-hidden group shadow-lg">
                    <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center gap-1">
                      <Tag className="w-3 h-3" /> DEAL
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="text-lg font-bold text-white">{d.name}</h3>
                      <p className="text-xs text-white/80">{d.country}</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="text-emerald-300 font-bold text-sm">$</span>
                        <span className="text-xs text-white/60 line-through">$$$$</span>
                        <span className="text-xs text-emerald-300 font-semibold">Budget-friendly</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Weather */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-xs text-sky-600 mb-2 border border-sky-100">
                <Cloud className="w-3 h-3" /> Live now
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Weather around the world</h2>
              <p className="text-gray-500 mt-1">Real-time forecasts for top destinations</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {destinations.slice(0, 3).map(d => {
              const w = weather[d.id];
              return (
                <Link key={d.id} to={`/city/${d.id}`} className="card-lift rounded-2xl overflow-hidden group bg-white border border-gray-100 shadow-lg hover:shadow-xl">
                  <div className="relative h-32 overflow-hidden">
                    <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <h3 className="text-white font-bold text-lg">{d.name}</h3>
                      <p className="text-white/80 text-xs">{d.country}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    {w ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{w.icon}</span>
                          <div>
                            <div className="text-2xl font-bold text-slate-900">{w.temp}°</div>
                            <div className="text-xs text-gray-500">{w.description}</div>
                          </div>
                        </div>
                        <div className="text-right text-xs text-gray-500">
                          <div>Feels {w.feelsLike}°</div>
                          <div>💧 {w.humidity}%</div>
                          <div>💨 {w.wind} km/h</div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <div className="w-4 h-4 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
                        Loading weather...
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.section>

        {/* Quick picks */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-xs text-teal-600 mb-2 border border-teal-100">
                <Zap className="w-3 h-3" /> Quick picks
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Popular escapes</h2>
              <p className="text-gray-500 mt-1">Handpicked weekend getaways</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickPicks.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link to={`/city/${d.id}`} className="card-lift block rounded-2xl overflow-hidden group bg-white border border-gray-100 shadow-lg hover:shadow-xl">
                  <div className="relative h-40 overflow-hidden">
                    <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur text-xs text-slate-900 font-semibold">
                      <Clock className="w-3 h-3" /> 3-5 days
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-slate-900 font-bold">{d.name}</h3>
                    <p className="text-xs text-gray-500">{d.country}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-slate-900 font-medium">{d.rating}</span>
                      </div>
                      <span className="text-xs text-emerald-600 font-semibold">{'$'.repeat(d.priceLevel)}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* New destinations */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 text-xs text-pink-600 mb-2 border border-pink-100">
                <Globe2 className="w-3 h-3" /> Fresh on GoTrip
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">New destinations</h2>
              <p className="text-gray-500 mt-1">Recently added cities to explore</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {newDestinations.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link to={`/city/${d.id}`} className="card-lift flex rounded-2xl overflow-hidden group bg-white border border-gray-100 shadow-lg hover:shadow-xl h-40">
                  <div className="relative w-40 flex-shrink-0 overflow-hidden">
                    <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-pink-500 text-white text-[10px] font-bold">NEW</div>
                  </div>
                  <div className="flex-1 p-5 flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-slate-900">{d.name}</h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" /> {d.country}</p>
                    <p className="text-sm text-gray-600 italic mt-2 line-clamp-2">{d.tagline}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex gap-1.5 flex-wrap">
                        {d.tags.slice(0, 2).map(t => (
                          <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 border border-gray-200 text-gray-600">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-amber-500">
                        <Star className="w-3 h-3 fill-amber-400" /> {d.rating}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <div className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-center bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 shadow-2xl shadow-orange-500/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
            <div className="relative">
              <Sparkles className="w-10 h-10 text-white/90 mx-auto mb-3" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Ready for your next trip?</h2>
              <p className="text-white/85 text-lg max-w-2xl mx-auto mb-6">Our AI will build a personalized day-by-day itinerary in seconds.</p>
              <Link to="/ai-planner" className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl text-orange-600 bg-white font-bold text-base shadow-xl hover:shadow-2xl transition hover:scale-105">
                <Wand2 className="w-4 h-4" /> Generate AI itinerary <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
