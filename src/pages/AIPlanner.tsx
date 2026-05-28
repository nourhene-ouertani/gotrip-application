import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import {
  Sparkles, MapPin, Calendar, DollarSign, Users, Wand2, RefreshCw,
  Plane, Hotel, Clock, ChevronRight, Check, TrendingUp, AlertCircle,
  Utensils, Car, Bus, Train, Loader2, Download, Zap,
} from 'lucide-react';
import { destinations } from '../data/destinations';
import { preferenceOptions, Activity } from '../data/aiData';
import { generateItinerary, PlannerInput, Itinerary } from '../services/aiPlanner';
import { useAuth } from '../contexts/AuthContext';
import { TripsDB } from '../services/db';

const typeIcon = (type: string) => {
  if (type === 'flight') return Plane;
  if (type === 'train') return Train;
  if (type === 'bus') return Bus;
  return Car;
};

const pinIcon = (emoji: string, color: string) =>
  L.divIcon({
    html: `<div style="background: ${color}; width: 36px; height: 36px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.3);"><span style="transform: rotate(45deg); font-size: 16px;">${emoji}</span></div>`,
    className: 'custom-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });

export default function AIPlanner() {
  const { user } = useAuth();
  const [input, setInput] = useState<PlannerInput>({
    destinationId: 'barcelona',
    days: 4,
    budget: 800,
    startDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
    preferences: ['culture', 'gastronomy'],
    travelers: 1,
  });
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [generating, setGenerating] = useState(false);
  const [activeDay, setActiveDay] = useState(1);
  const [saved, setSaved] = useState(false);

  const destination = useMemo(
    () => destinations.find(d => d.id === input.destinationId) || destinations[0],
    [input.destinationId]
  );

  const togglePref = (p: string) => {
    setInput(prev => ({
      ...prev,
      preferences: prev.preferences.includes(p as any)
        ? prev.preferences.filter(x => x !== p)
        : [...prev.preferences, p as any],
    }));
    setItinerary(null); // Invalidate previous result
  };

  const handleGenerate = async () => {
    if (input.preferences.length === 0) {
      alert('Please select at least one preference');
      return;
    }
    setGenerating(true);
    setSaved(false);
    // Simulate AI processing
    await new Promise(r => setTimeout(r, 1200));
    const result = generateItinerary(input);
    setItinerary(result);
    setActiveDay(1);
    setGenerating(false);
  };

  const handleSave = async () => {
    if (!user || !itinerary) return;
    const endDate = new Date(input.startDate);
    endDate.setDate(endDate.getDate() + input.days - 1);
    const notes = `AI-generated trip:\n${itinerary.hotel.name} (${itinerary.hotel.stars}★)\n${itinerary.transport.description}\n${itinerary.days.length} days of ${input.preferences.join(', ')}`;
    await TripsDB.create({
      userId: user.id,
      destinationId: input.destinationId,
      title: `${destination.name} — AI trip`,
      startDate: input.startDate,
      endDate: endDate.toISOString().split('T')[0],
      budget: input.budget,
      notes,
    });
    setSaved(true);
  };

  const budgetLabel = (b: number) => {
    if (b < 400) return { label: 'Budget', color: 'text-emerald-400' };
    if (b < 1000) return { label: 'Mid-range', color: 'text-sky-400' };
    if (b < 2500) return { label: 'Comfort', color: 'text-purple-400' };
    return { label: 'Luxury', color: 'text-amber-400' };
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-xs mb-3 border border-teal-100">
            <Sparkles className="w-3 h-3 text-teal-500" />
            <span className="bg-gradient-to-r from-teal-500 to-orange-500 bg-clip-text text-transparent font-semibold">AI TRAVEL PLANNER</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
            Let our <span className="bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">AI craft</span> your
            <br />perfect trip
          </h1>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl">
            Tell us your agenda, budget and preferences — our AI optimizes transport, hotel and activities into a day-by-day itinerary.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* ============ LEFT: Form ============ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Destination */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-teal-50 to-sky-50 border border-teal-100 shadow-lg">
              <label className="flex items-center gap-2 text-slate-900 font-semibold mb-3">
                <MapPin className="w-4 h-4 text-teal-500" /> Destination
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
                {destinations.map(d => (
                  <button
                    key={d.id}
                    onClick={() => setInput({ ...input, destinationId: d.id })}
                    className={`relative h-20 rounded-xl overflow-hidden transition ${
                      input.destinationId === d.id ? 'ring-2 ring-teal-400 scale-[1.02]' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-2 left-2 text-white text-xs font-bold">{d.name}</div>
                    {input.destinationId === d.id && (
                      <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-teal-400 flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Agenda - dates + duration */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 shadow-lg">
              <label className="flex items-center gap-2 text-slate-900 font-semibold mb-3">
                <Calendar className="w-4 h-4 text-orange-500" /> Agenda
              </label>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Start date</div>
                  <input
                    type="date"
                    value={input.startDate}
                    onChange={e => setInput({ ...input, startDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 text-slate-900 text-sm focus:outline-none focus:border-orange-400"
                  />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Duration</div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-gray-200">
                    <span className="text-slate-900 font-bold">{input.days}</span>
                    <span className="text-xs text-gray-500">days</span>
                  </div>
                </div>
              </div>
              <div>
                <input
                  type="range"
                  min={1}
                  max={14}
                  value={input.days}
                  onChange={e => setInput({ ...input, days: parseInt(e.target.value) })}
                  className="w-full accent-orange-500"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>1 day</span>
                  <span>14 days</span>
                </div>
              </div>
            </div>

            {/* Budget */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <label className="flex items-center gap-2 text-slate-900 font-semibold">
                  <DollarSign className="w-4 h-4 text-emerald-500" /> Budget
                </label>
                <span className={`text-sm font-bold ${budgetLabel(input.budget).color}`}>
                  {budgetLabel(input.budget).label}
                </span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl font-bold text-slate-900">${input.budget}</span>
                <span className="text-gray-500 text-sm">USD total</span>
              </div>
              <input
                type="range"
                min={100}
                max={5000}
                step={50}
                value={input.budget}
                onChange={e => setInput({ ...input, budget: parseInt(e.target.value) })}
                className="w-full accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>$100</span>
                <span>$2,500</span>
                <span>$5,000</span>
              </div>
            </div>

            {/* Travelers */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 shadow-lg">
              <label className="flex items-center gap-2 text-slate-900 font-semibold mb-3">
                <Users className="w-4 h-4 text-pink-500" /> Travelers
              </label>
              <div className="flex items-center gap-3">
                {[1, 2, 3, 4].map(n => (
                  <button
                    key={n}
                    onClick={() => setInput({ ...input, travelers: n })}
                    className={`flex-1 py-3 rounded-xl font-semibold text-sm transition ${
                      input.travelers === n
                        ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                        : 'bg-white text-gray-600 hover:bg-pink-50 border border-gray-200'
                    }`}
                  >
                    {n === 4 ? '4+' : n}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferences */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-100 shadow-lg">
              <label className="flex items-center gap-2 text-slate-900 font-semibold mb-3">
                <Wand2 className="w-4 h-4 text-violet-500" /> Travel style
                <span className="text-xs text-gray-500 font-normal">(pick {input.preferences.length === 0 ? 'at least 1' : input.preferences.length})</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {preferenceOptions.map(p => {
                  const active = input.preferences.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => togglePref(p.id)}
                      className={`relative p-3 rounded-xl transition overflow-hidden ${
                        active ? 'ring-2 ring-violet-400' : 'bg-white hover:bg-violet-50 border border-gray-200'
                      }`}
                    >
                      {active && <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-20`} />}
                      <div className="relative flex items-center gap-2">
                        <span className="text-2xl">{p.emoji}</span>
                        <span className="text-slate-900 text-sm font-medium">{p.label}</span>
                        {active && <Check className="w-4 h-4 text-violet-500 ml-auto" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={generating || input.preferences.length === 0}
              className="btn-glow w-full py-4 rounded-2xl text-white font-bold text-lg bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {generating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  AI is optimizing your trip...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate AI Itinerary
                </>
              )}
            </button>
          </motion.div>

          {/* ============ RIGHT: Result ============ */}
          <div className="lg:col-span-3">
            {!itinerary && !generating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl p-12 text-center min-h-[600px] flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-orange-50 to-pink-50 border border-gray-100 shadow-xl"
              >
                <div className="relative mb-6">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 flex items-center justify-center shadow-2xl shadow-orange-500/50">
                    <Wand2 className="w-14 h-14 text-white" />
                  </div>
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 blur-2xl opacity-50 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Your AI travel assistant is ready</h3>
                <p className="text-gray-500 max-w-md mb-6">
                  Fill in your trip details on the left and our AI will generate a personalized day-by-day itinerary with transport, hotel and activities.
                </p>
                <div className="grid grid-cols-3 gap-3 w-full max-w-md">
                  {[
                    { icon: Plane, label: 'Transport', color: 'from-teal-500 to-sky-500' },
                    { icon: Hotel, label: 'Hotels', color: 'from-orange-500 to-pink-500' },
                    { icon: Utensils, label: 'Activities', color: 'from-pink-500 to-rose-500' },
                  ].map(f => (
                    <div key={f.label} className="bg-white rounded-xl p-3 border border-gray-100 shadow-md">
                      <div className={`w-8 h-8 mx-auto rounded-lg bg-gradient-to-br ${f.color} flex items-center justify-center mb-1.5`}>
                        <f.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-xs text-slate-700 text-center font-medium">{f.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {generating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl p-12 text-center min-h-[600px] flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-orange-50 to-pink-50 border border-gray-100 shadow-xl"
              >
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-orange-500/30 animate-ping" />
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-orange-400 border-r-pink-400 animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-orange-500 animate-pulse" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">AI is working its magic ✨</h3>
                <div className="space-y-2 text-sm text-gray-500 max-w-sm">
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin text-teal-500" />
                    <span>Analyzing {input.days} days in {destination.name}...</span>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin text-orange-500" />
                    <span>Matching hotels to your ${input.budget} budget...</span>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin text-pink-500" />
                    <span>Curating {input.preferences.join(', ')} activities...</span>
                  </motion.div>
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {itinerary && !generating && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  {/* Summary hero */}
                  <div className="relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-xl">
                    <div className="relative h-48 overflow-hidden">
                      <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
                      <div className="absolute top-4 right-4 flex gap-2">
                        <button
                          onClick={handleGenerate}
                          className="p-2 rounded-lg bg-white/90 backdrop-blur hover:bg-white transition shadow-lg"
                          title="Regenerate"
                        >
                          <RefreshCw className="w-4 h-4 text-slate-700" />
                        </button>
                        <button onClick={handleSave} className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-teal-500 to-orange-500 text-white text-xs font-semibold flex items-center gap-1 shadow-lg">
                          {saved ? <><Check className="w-3 h-3" /> Saved</> : <><Download className="w-3 h-3" /> Save trip</>}
                        </button>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="text-xs text-teal-600 font-semibold mb-1">AI-GENERATED ITINERARY</div>
                      <h2 className="text-2xl font-bold text-slate-900">{input.days} days in {destination.name}</h2>
                      <p className="text-sm text-gray-500 mt-1">
                        ${input.budget} budget • {input.travelers} traveler{input.travelers > 1 ? 's' : ''} • {input.preferences.map(p => preferenceOptions.find(x => x.id === p)?.emoji).join(' ')}
                      </p>
                    </div>
                  </div>

                  {/* Transport + Hotel */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Transport card */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="rounded-2xl overflow-hidden bg-gradient-to-br from-teal-50 to-sky-50 border border-teal-100 shadow-lg"
                    >
                      <div className="relative h-28 overflow-hidden">
                        <img src={itinerary.transport.image} alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-teal-500 text-[10px] text-white font-semibold uppercase">Transport</div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {(() => { const Ico = typeIcon(itinerary.transport.type); return <Ico className="w-4 h-4 text-teal-500" />; })()}
                            <span className="text-slate-900 font-bold text-sm capitalize">{itinerary.transport.type}</span>
                          </div>
                          <span className="text-teal-600 font-bold">${itinerary.transport.price}</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{itinerary.transport.description}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {itinerary.transport.durationHours}h</span>
                          <span className={`flex items-center gap-1 ${itinerary.transport.co2 === 'low' ? 'text-emerald-600' : itinerary.transport.co2 === 'medium' ? 'text-amber-600' : 'text-red-600'}`}>
                            🌱 {itinerary.transport.co2} CO₂
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Hotel card */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="rounded-2xl overflow-hidden bg-gradient-to-br from-orange-50 to-pink-50 border border-orange-100 shadow-lg"
                    >
                      <div className="relative h-28 overflow-hidden">
                        <img src={itinerary.hotel.image} alt={itinerary.hotel.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-orange-500 text-[10px] text-white font-semibold uppercase">Hotel</div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Hotel className="w-4 h-4 text-orange-500" />
                            <span className="text-slate-900 font-bold text-sm truncate">{itinerary.hotel.name}</span>
                          </div>
                          <span className="text-orange-600 font-bold text-sm">${itinerary.hotel.pricePerNight}/night</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-2 line-clamp-1">{itinerary.hotel.description}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span>{'⭐'.repeat(itinerary.hotel.stars)}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {itinerary.hotel.distanceToCenter}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Budget breakdown */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="rounded-2xl p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-slate-900 font-bold flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-500" /> Budget breakdown
                      </h3>
                      <span className={`text-sm font-bold ${itinerary.remainingBudget >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                        {itinerary.remainingBudget >= 0 ? `+$${itinerary.remainingBudget.toFixed(0)} left` : `-$${Math.abs(itinerary.remainingBudget).toFixed(0)} over`}
                      </span>
                    </div>

                    {/* Bar chart */}
                    <div className="h-6 flex rounded-full overflow-hidden mb-4 bg-white/80">
                      {[
                        { label: 'Transport', value: itinerary.breakdown.transport, color: 'from-teal-500 to-sky-500' },
                        { label: 'Hotel', value: itinerary.breakdown.hotel, color: 'from-orange-500 to-pink-500' },
                        { label: 'Activities', value: itinerary.breakdown.activities, color: 'from-pink-500 to-rose-500' },
                        { label: 'Food', value: itinerary.breakdown.food, color: 'from-amber-500 to-orange-500' },
                      ].map(b => {
                        const pct = (b.value / itinerary.breakdown.total) * 100;
                        return (
                          <div
                            key={b.label}
                            className={`bg-gradient-to-r ${b.color} relative group`}
                            style={{ width: `${pct}%` }}
                            title={`${b.label}: $${b.value.toFixed(0)}`}
                          />
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { label: 'Transport', value: itinerary.breakdown.transport, icon: Plane, color: 'from-teal-500 to-sky-500' },
                        { label: 'Hotel', value: itinerary.breakdown.hotel, icon: Hotel, color: 'from-orange-500 to-pink-500' },
                        { label: 'Activities', value: itinerary.breakdown.activities, icon: Wand2, color: 'from-pink-500 to-rose-500' },
                        { label: 'Food', value: itinerary.breakdown.food, icon: Utensils, color: 'from-amber-500 to-orange-500' },
                      ].map(b => (
                        <div key={b.label} className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                          <div className="flex items-center justify-between mb-1">
                            <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${b.color} flex items-center justify-center`}>
                              <b.icon className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="text-xs text-gray-500">{Math.round((b.value / itinerary.breakdown.total) * 100)}%</span>
                          </div>
                          <div className="text-slate-900 font-bold text-lg">${b.value.toFixed(0)}</div>
                          <div className="text-xs text-gray-500">{b.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Day tabs */}
                  <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
                    {itinerary.days.map(d => (
                      <button
                        key={d.dayNumber}
                        onClick={() => setActiveDay(d.dayNumber)}
                        className={`flex-shrink-0 px-4 py-2 rounded-xl font-semibold text-sm transition ${
                          activeDay === d.dayNumber
                            ? 'bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30'
                            : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                        }`}
                      >
                        Day {d.dayNumber}
                        <div className="text-[10px] opacity-80">${d.totalCost}</div>
                      </button>
                    ))}
                  </div>

                  {/* Active day timeline */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeDay}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="rounded-2xl p-5 bg-white border border-gray-100 shadow-lg"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-slate-900 font-bold text-lg">Day {activeDay}</h3>
                          <p className="text-xs text-gray-500">
                            {new Date(itinerary.days[activeDay - 1].date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">Day cost</div>
                          <div className="text-lg font-bold text-teal-600">${itinerary.days[activeDay - 1].totalCost}</div>
                        </div>
                      </div>

                      <div className="relative pl-8">
                        <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-teal-500 via-orange-500 to-pink-500" />
                        <div className="space-y-4">
                          {itinerary.days[activeDay - 1].activities.map((a: Activity, i: number) => (
                            <motion.div
                              key={a.id}
                              initial={{ opacity: 0, x: 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="relative"
                            >
                              <div className="absolute -left-5 top-3 w-4 h-4 rounded-full bg-gradient-to-br from-teal-400 to-pink-500 border-2 border-white shadow-md" />
                              <div className="bg-white rounded-xl overflow-hidden flex flex-col sm:flex-row border border-gray-100 shadow-md">
                                <img src={a.image} alt={a.name} className="w-full sm:w-32 h-24 sm:h-auto object-cover" />
                                <div className="flex-1 p-3">
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <div className="text-xs text-gray-500 uppercase mb-0.5">
                                        {a.timeOfDay === 'morning' ? '🌅 Morning' : a.timeOfDay === 'afternoon' ? '☀️ Afternoon' : a.timeOfDay === 'evening' ? '🌆 Evening' : '✨ Any time'}
                                      </div>
                                      <h4 className="text-slate-900 font-bold text-sm">{a.name}</h4>
                                    </div>
                                    {a.price > 0 ? (
                                      <span className="text-teal-600 font-bold text-sm whitespace-nowrap">${a.price}</span>
                                    ) : (
                                      <span className="text-emerald-600 font-bold text-sm whitespace-nowrap">FREE</span>
                                    )}
                                  </div>
                                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">{a.description}</p>
                                  <div className="flex items-center gap-3 mt-2 text-[10px] text-gray-500">
                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {a.durationHours}h</span>
                                    <span className="capitalize">{a.category}</span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                          {itinerary.days[activeDay - 1].activities.length === 0 && (
                            <div className="text-center py-8 text-gray-500 text-sm">
                              <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                              Free day — explore on your own!
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Map with pins */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-xl"
                  >
                    <div className="p-4 border-b border-gray-100">
                      <h3 className="text-slate-900 font-bold flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-pink-500" /> Interactive map
                      </h3>
                    </div>
                    <div style={{ height: 380 }}>
                      <MapContainer center={[destination.lat, destination.lng]} zoom={12} style={{ height: '100%', width: '100%' }}>
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <Marker position={[destination.lat, destination.lng]} icon={pinIcon('🏨', '#f97316')}>
                          <Popup>
                            <div className="min-w-[180px]">
                              <div className="font-bold text-slate-900">{itinerary.hotel.name}</div>
                              <div className="text-xs text-gray-500">Your stay • {itinerary.hotel.stars}★</div>
                              <div className="text-xs text-orange-600 mt-1">${itinerary.hotel.pricePerNight}/night</div>
                            </div>
                          </Popup>
                        </Marker>
                        {destination.highlights.map(h => (
                          <Marker key={h.name} position={[h.lat, h.lng]} icon={pinIcon(h.icon, '#ec4899')}>
                            <Popup>
                              <div className="min-w-[180px]">
                                <div className="font-bold text-slate-900">{h.icon} {h.name}</div>
                                <div className="text-xs text-gray-500">{h.description}</div>
                              </div>
                            </Popup>
                          </Marker>
                        ))}
                      </MapContainer>
                    </div>
                  </motion.div>

                  {/* AI tips */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-2xl p-5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 shadow-lg"
                  >
                    <h3 className="text-slate-900 font-bold mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" /> AI recommendations
                    </h3>
                    {itinerary.remainingBudget < 0 && (
                      <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 mb-3">
                        <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-red-700">Your itinerary is ${Math.abs(itinerary.remainingBudget).toFixed(0)} over budget. Try reducing the trip length or switching to cheaper transport.</div>
                      </div>
                    )}
                    <ul className="space-y-2">
                      {itinerary.tips.map((t, i) => (
                        <li key={i} className="flex gap-2 text-sm text-slate-700">
                          <ChevronRight className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
