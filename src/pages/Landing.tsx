import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, ArrowRight, Star, Shield,
  ChevronRight, Users, Globe2, CheckCircle2, Zap,
  Hotel, Car, Train, Bus,
  MapPin, Calendar, Brain,
  Search, Plane,
} from 'lucide-react';
import { destinations } from '../data/destinations';

export default function Landing() {
  const features = [
    { icon: Brain, title: 'AI Travel Assistant', desc: 'Chat with TripBot for personalized recommendations, packing tips and instant itinerary help.', gradient: 'from-teal-500 to-sky-500' },
    { icon: MapPin, title: 'Interactive Maps', desc: 'Explore destinations with interactive maps showing attractions, restaurants, and hidden gems.', gradient: 'from-orange-500 to-pink-500' },
    { icon: Calendar, title: 'Live Weather', desc: 'Real-time weather and 5-day forecasts for every destination so you pack perfectly.', gradient: 'from-sky-500 to-blue-500' },
    { icon: Globe2, title: 'Virtual Explore', desc: 'Preview cities with curated photo galleries and street-level insights before you book.', gradient: 'from-pink-500 to-rose-500' },
    { icon: Zap, title: 'Smart Planner', desc: 'Budget tracking, timeline builder, and notes — everything to plan your trip in one place.', gradient: 'from-amber-500 to-orange-500' },
    { icon: Shield, title: 'Your Data, Safe', desc: 'All your plans, saved places and chat history are stored securely in your personal vault.', gradient: 'from-fuchsia-500 to-pink-500' },
  ];

  const testimonials = [
    { name: 'Sophie M.', role: 'Solo traveler', avatar: 'S', text: 'TripBot helped me plan 3 weeks across Asia in one afternoon. The live weather saved me from packing disaster!', rating: 5 },
    { name: 'Marco R.', role: 'Family of 4', avatar: 'M', text: 'The interactive maps are a game changer. My kids loved exploring cities virtually before our trip.', rating: 5 },
    { name: 'Aïcha K.', role: 'Digital nomad', avatar: 'A', text: 'Finally a travel app that feels personal. The AI recommendations match exactly my style of travel.', rating: 5 },
  ];

  return (
    <div className="relative overflow-hidden bg-white">
      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background photo */}
        <motion.img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80"
          alt="Tropical beach aerial"
          initial={{ scale: 1.1 }}
          animate={{ scale: [1.1, 1.05, 1.1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-slate-900/60" />

        {/* Hero Content */}
        <div className="relative max-w-5xl mx-auto px-6 py-20 flex flex-col items-center text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-6 drop-shadow-2xl">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                Votre voyage de rêve
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                planifié par l'
              </motion.span>
              <motion.span
                className="bg-gradient-to-r from-teal-300 via-sky-300 to-white bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4, type: 'spring', stiffness: 100 }}
              >
                IA
              </motion.span>
            </h1>

            <motion.p
              className="mt-6 text-lg md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Destination, budget, préférences — notre IA génère un itinéraire complet
              avec transport, hôtels et activités en quelques secondes.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link
                to="/explore"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-slate-900 font-bold text-lg bg-white shadow-2xl hover:shadow-white/30 hover:scale-105 transition-all"
              >
                <Search className="w-5 h-5 text-teal-600" />
                Explorer les destinations
              </Link>
              <Link
                to="/ai-planner"
                className="btn-glow group inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-lg bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:scale-105 transition-all"
              >
                <Zap className="w-5 h-5" />
                Planifier avec l'IA
              </Link>
            </motion.div>

            <motion.div
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              {[
                { value: '15K+', label: 'Voyageurs actifs' },
                { value: '500+', label: 'Destinations' },
                { value: '4.9', label: 'Note moyenne' },
                { value: '24/7', label: 'Support IA' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-white drop-shadow-lg">{s.value}</div>
                  <div className="text-sm text-white/80 mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="relative py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-xs text-teal-600 mb-4 border border-teal-100">
              <Zap className="w-3 h-3" /> Features
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Tout ce dont vous avez besoin pour{' '}
              <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">voyager mieux</span>
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              Un toolkit complet pour les voyageurs modernes — tout dans une seule belle app.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-lift group rounded-2xl p-6 bg-white border border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-teal-500/10"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DESTINATIONS PREVIEW ============ */}
      <section className="relative py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between flex-wrap gap-4 mb-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-xs text-orange-600 mb-3 border border-orange-100">
                <Globe2 className="w-3 h-3" /> Destinations populaires
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Où irez-vous ensuite ?</h2>
            </div>
            <Link to="/explore" className="text-sm text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-1">
              Voir tout <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.slice(0, 4).map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-lift group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-xl bg-white"
              >
                <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{d.rating}</span>
                    <span className="text-white/60">•</span>
                    <span className="text-white/80">{'$'.repeat(d.priceLevel)}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{d.name}</h3>
                  <p className="text-sm text-white/80">{d.country}</p>
                  <div className="mt-3 flex gap-1.5 flex-wrap">
                    {d.tags.slice(0, 2).map(t => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-full bg-white/20 text-white border border-white/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VIP ESCAPES ============ */}
      <section className="relative py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between flex-wrap gap-4 mb-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-xs text-white mb-3 border border-amber-500/30">
                <Star className="w-3 h-3 fill-white" /> VIP Escapes
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white">Voyages d'exception</h2>
              <p className="mt-3 text-gray-400 text-lg max-w-2xl">
                Découvrez nos séjours VIP exclusifs pour une expérience inoubliable.
              </p>
            </div>
            <Link to="/explore" className="text-sm text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1">
              Voir tout <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Maldives', country: 'Maldives', price: '$$$', rating: 4.9, tags: ['Luxury', 'Beach', 'Romance'], image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80' },
              { name: 'Santorini', country: 'Greece', price: '$$$', rating: 4.9, tags: ['Romance', 'Luxury', 'View'], image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=80' },
              { name: 'Dubai', country: 'UAE', price: '$$$', rating: 4.6, tags: ['Luxury', 'Shopping', 'Desert'], image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80' },
            ].map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-lift group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-2xl border border-white/10"
              >
                <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-amber-500/90 text-white text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-white" /> VIP
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{d.rating}</span>
                    <span className="text-white/60">•</span>
                    <span className="text-white/80">{d.price}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-1">{d.name}</h3>
                  <p className="text-sm text-gray-300 mb-3">{d.country}</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {d.tags.map(t => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOTELS & STAYS ============ */}
      <section className="relative py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 text-xs text-pink-600 mb-3 border border-pink-100">
              <Hotel className="w-3 h-3" /> Hôtels & Séjours
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Des séjours pour <span className="bg-gradient-to-r from-teal-500 to-sky-500 bg-clip-text text-transparent">tous les styles</span>
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              Des auberges cosy aux palaces 5 étoiles — notre IA trouve la correspondance parfaite pour votre budget.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: 'Boutique Loft, Paris', price: 180, rating: 4.9, type: 'Boutique', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80', gradient: 'from-pink-500 to-rose-500' },
              { name: 'Beach Villa, Bali', price: 150, rating: 4.8, type: 'Resort', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80', gradient: 'from-teal-500 to-sky-500' },
              { name: 'Skyline Suite, NYC', price: 320, rating: 4.7, type: 'Luxury', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', gradient: 'from-orange-500 to-pink-500' },
              { name: 'Ryokan, Tokyo', price: 120, rating: 4.9, type: 'Traditionnel', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=80', gradient: 'from-amber-500 to-orange-500' },
            ].map((h, i) => (
              <motion.div
                key={h.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-lift group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={h.image} alt={h.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                  <div className={`absolute top-3 left-3 px-2 py-1 rounded-full bg-gradient-to-r ${h.gradient} text-white text-[10px] font-bold uppercase`}>
                    {h.type}
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur text-xs text-slate-900 font-semibold">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {h.rating}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-slate-900 font-bold mb-1">{h.name}</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-teal-600">${h.price}</span>
                      <span className="text-gray-400 text-xs"> /nuit</span>
                    </div>
                    <button className="text-xs text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-1">
                      Voir <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TRANSPORT ============ */}
      <section className="relative py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between flex-wrap gap-4 mb-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-xs text-teal-600 mb-3 border border-teal-100">
                <Car className="w-3 h-3" /> Options de transport
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                Voyagez <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent">à votre façon</span>
              </h2>
              <p className="mt-3 text-gray-500 text-lg max-w-2xl">
                Vols, trains, bus et locations de voitures — notre IA compare les options selon prix, temps et empreinte CO₂.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { type: 'Vols', icon: Plane, price: 'dès 180$', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80', features: ['Rapide', 'Global', 'Direct'], gradient: 'from-sky-500 to-blue-500' },
              { type: 'Trains', icon: Train, price: 'dès 110$', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80', features: ['Écologique', 'Scénique', 'Centre-ville'], gradient: 'from-teal-500 to-emerald-500' },
              { type: 'Bus', icon: Bus, price: 'dès 45$', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80', features: ['Budget', 'Nuit', 'Flexible'], gradient: 'from-orange-500 to-amber-500' },
              { type: 'Location voiture', icon: Car, price: 'dès 35$/jour', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80', features: ['Liberté', 'Road trips', 'Famille'], gradient: 'from-pink-500 to-fuchsia-500' },
            ].map((t, i) => (
              <motion.div
                key={t.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-lift group relative rounded-2xl overflow-hidden h-72 shadow-lg bg-white"
              >
                <img src={t.image} alt={t.type} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                <div className={`absolute inset-0 bg-gradient-to-br ${t.gradient} opacity-0 group-hover:opacity-20 transition-opacity`} />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center mb-3 shadow-lg`}>
                    <t.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{t.type}</h3>
                  <div className="text-sm text-teal-300 font-semibold mb-2">{t.price}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.features.map(f => (
                      <span key={f} className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 border border-white/20 text-white">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="relative py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Planifiez votre voyage en{' '}
              <span className="bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">3 étapes simples</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Découvrir', desc: 'Parcourez les destinations, vérifiez la météo en direct et explorez les villes virtuellement.', icon: Globe2 },
              { num: '02', title: 'Planifier', desc: 'Discutez avec TripBot AI, sauvegardez vos coups de cœur et construisez votre itinéraire.', icon: Brain },
              { num: '03', title: 'Voyager', desc: 'Accédez à votre voyage partout, obtenez des mises à jour en temps réel et profitez.', icon: Plane },
            ].map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative rounded-2xl p-8 text-center bg-slate-50 border border-gray-100"
              >
                <div className="text-6xl font-black bg-gradient-to-r from-teal-200 to-orange-200 bg-clip-text text-transparent mb-4 opacity-50">{s.num}</div>
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 flex items-center justify-center mb-4 shadow-lg shadow-orange-500/30">
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="relative py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-xs text-amber-600 mb-3 border border-amber-100">
              <Users className="w-3 h-3" /> Aimé par les voyageurs
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Histoires vraies, vrais voyages</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6 bg-white border border-gray-100 shadow-lg"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-orange-500 flex items-center justify-center text-white font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-slate-900 font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative py-24 px-6 bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl p-12 md:p-16 text-center bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 shadow-2xl shadow-orange-500/40"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.15),transparent_50%)]" />
          <div className="relative">
            <Sparkles className="w-12 h-12 text-white/90 mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Votre prochaine aventure commence ici
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
              Rejoignez GoTrip gratuitement et laissez notre IA construire votre voyage parfait en quelques minutes.
            </p>
            <Link
              to="/register"
              className="btn-glow inline-flex items-center gap-2 px-8 py-4 rounded-xl text-orange-600 bg-white font-bold text-lg shadow-xl hover:shadow-2xl transition hover:scale-105"
            >
              Créer un compte gratuit <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-white/60 text-xs mt-4 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Aucune carte de crédit requise
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
