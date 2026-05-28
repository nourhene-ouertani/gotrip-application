import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalIcon, Plus, Trash2, MapPin, DollarSign, StickyNote, Plane, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { TripsDB, Trip } from '../services/db';
import { destinations } from '../data/destinations';

export default function Planner() {
  const { user } = useAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    destinationId: destinations[0].id,
    title: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: (() => { const d = new Date(); d.setDate(d.getDate() + 7); return d.toISOString().split('T')[0]; })(),
    budget: 1500,
    notes: '',
  });

  useEffect(() => {
    if (!user) return;
    TripsDB.list(user.id).then(setTrips);
  }, [user]);

  const create = async () => {
    if (!user || !form.title) return;
    await TripsDB.create({ ...form, userId: user.id });
    const updated = await TripsDB.list(user.id);
    setTrips(updated);
    setShowForm(false);
    setForm({ ...form, title: '', notes: '' });
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this trip?')) return;
    await TripsDB.remove(id);
    setTrips(trips.filter(t => t.id !== id));
  };

  const totalBudget = trips.reduce((sum, t) => sum + t.budget, 0);
  const totalDays = trips.reduce((sum, t) => {
    const days = Math.ceil((new Date(t.endDate).getTime() - new Date(t.startDate).getTime()) / (1000 * 60 * 60 * 24));
    return sum + days;
  }, 0);

  return (
    <div className="min-h-screen">
      <div className="absolute inset-0 bg-aurora -z-10 opacity-30" />
      <div className="blob w-[400px] h-[400px] bg-purple-500 top-[10%] right-[5%] -z-10" />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-xs text-teal-600 mb-3 border border-teal-100">
            <CalIcon className="w-3 h-3" /> Trip planner
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Plan your adventures</h1>
          <p className="text-gray-500 mt-2 text-lg">Organize, budget and track all your upcoming trips in one place.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total trips', value: trips.length, icon: Plane, color: 'from-teal-500 to-sky-500' },
            { label: 'Total days', value: totalDays, icon: CalIcon, color: 'from-orange-500 to-pink-500' },
            { label: 'Total budget', value: `$${totalBudget.toLocaleString()}`, icon: DollarSign, color: 'from-emerald-500 to-teal-500' },
            { label: 'AI suggestions', value: '∞', icon: Sparkles, color: 'from-amber-500 to-orange-500' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3 shadow-md`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add trip button / form */}
        {!showForm ? (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setShowForm(true)}
            className="w-full py-6 rounded-2xl bg-white border-2 border-dashed border-gray-300 hover:border-teal-400 hover:bg-teal-50/50 transition flex items-center justify-center gap-2 text-slate-600 hover:text-teal-600 mb-8 shadow-sm"
          >
            <Plus className="w-5 h-5" />
            <span className="font-semibold">Add new trip</span>
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-white rounded-2xl p-6 mb-8 shadow-xl border border-gray-100"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4">Create a new trip</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Trip title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Summer in Tokyo"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Destination</label>
                <select
                  value={form.destinationId}
                  onChange={e => setForm({ ...form, destinationId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:outline-none focus:border-teal-500"
                >
                  {destinations.map(d => (
                    <option key={d.id} value={d.id}>{d.name}, {d.country}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Budget (USD)</label>
                <input
                  type="number"
                  value={form.budget}
                  onChange={e => setForm({ ...form, budget: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Start date</label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={e => setForm({ ...form, startDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">End date</label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={e => setForm({ ...form, endDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Notes</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  placeholder="Must-see spots, flight numbers, hotel bookings..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 placeholder-gray-400 focus:outline-none focus:border-teal-500 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={create}
                disabled={!form.title}
                className="btn-glow px-6 py-2.5 rounded-xl text-white font-semibold bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 disabled:opacity-50 shadow-lg"
              >
                Create trip
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition font-medium"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}

        {/* Trips list */}
        <div className="space-y-4">
          {trips.map((t, i) => {
            const dest = destinations.find(d => d.id === t.destinationId);
            const days = Math.ceil((new Date(t.endDate).getTime() - new Date(t.startDate).getTime()) / (1000 * 60 * 60 * 24));
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-5 card-lift flex flex-col md:flex-row gap-5 shadow-lg border border-gray-100"
              >
                <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
                  <img src={dest?.image || ''} alt="" className="w-full h-full object-cover" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{t.title}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {dest?.name}, {dest?.country}
                      </p>
                    </div>
                    <button onClick={() => remove(t.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                    <div className="flex items-center gap-1.5">
                      <CalIcon className="w-3.5 h-3.5 text-sky-500" />
                      {new Date(t.startDate).toLocaleDateString()} → {new Date(t.endDate).toLocaleDateString()}
                      <span className="text-gray-400">({days} days)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                      ${t.budget.toLocaleString()}
                    </div>
                  </div>

                  {t.notes && (
                    <div className="flex items-start gap-2 text-sm text-slate-600 bg-slate-50 rounded-lg p-3 border border-gray-100">
                      <StickyNote className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-gray-400" />
                      <span>{t.notes}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {trips.length === 0 && !showForm && (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto rounded-full bg-slate-50 border border-gray-200 flex items-center justify-center mb-4">
                <Plane className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No trips planned yet</h3>
              <p className="text-gray-500 mt-2">Start planning your first adventure!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
