import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User as UserIcon, Mail, LogOut, Heart, Plane, MessageCircle,
  MapPin, Calendar, Sparkles, Settings, Shield,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SavedDB, TripsDB, Trip, ChatDB } from '../services/db';
import { destinations } from '../data/destinations';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [savedCount, setSavedCount] = useState(0);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [savedList, setSavedList] = useState<string[]>([]);
  const [chatCount, setChatCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    SavedDB.list(user.id).then(list => {
      setSavedCount(list.length);
      setSavedList(list.map(s => s.destinationId));
    });
    TripsDB.list(user.id).then(setTrips);
    ChatDB.list(user.id).then(list => setChatCount(list.length));
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const memberSince = user ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '';

  return (
    <div className="min-h-screen">
      <div className="absolute inset-0 bg-aurora -z-10 opacity-30" />
      <div className="blob w-[400px] h-[400px] bg-purple-500 top-[10%] left-[5%] -z-10" />

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 mb-8 relative overflow-hidden shadow-xl border border-gray-100"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-orange-500/5" />
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 flex items-center justify-center text-5xl font-bold text-white shadow-2xl shadow-orange-500/40">
                {user?.avatar}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-400 border-4 border-white flex items-center justify-center shadow-md">
                <span className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-slate-900">{user?.name}</h1>
              <div className="flex items-center justify-center md:justify-start gap-2 text-gray-500 mt-1">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user?.email}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-gray-500 mt-1 text-sm">
                <Calendar className="w-4 h-4" />
                Member since {memberSince}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-xl bg-slate-50 border border-gray-200 hover:bg-red-50 hover:border-red-200 text-slate-600 hover:text-red-600 transition flex items-center gap-2 font-medium"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Trips planned', value: trips.length, icon: Plane, color: 'from-teal-500 to-sky-500' },
            { label: 'Saved places', value: savedCount, icon: Heart, color: 'from-pink-500 to-rose-500' },
            { label: 'AI messages', value: chatCount, icon: MessageCircle, color: 'from-orange-500 to-amber-500' },
            { label: 'Destinations seen', value: Math.min(trips.length, 99), icon: MapPin, color: 'from-emerald-500 to-teal-500' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3 shadow-md`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Saved places */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500" /> Saved places
            </h2>
            {savedList.length === 0 ? (
              <div className="text-center py-8">
                <Heart className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500 text-sm">No saved places yet</p>
                <Link to="/explore" className="text-teal-600 text-sm hover:text-teal-700 mt-2 inline-block font-medium">
                  Explore destinations →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {savedList.slice(0, 5).map(id => {
                  const d = destinations.find(x => x.id === id);
                  if (!d) return null;
                  return (
                    <Link key={id} to={`/city/${id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-gray-100">
                      <img src={d.image} alt="" className="w-14 h-14 rounded-lg object-cover shadow-sm" />
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-900 font-semibold text-sm truncate">{d.name}</div>
                        <div className="text-gray-500 text-xs">{d.country}</div>
                      </div>
                      <Heart className="w-4 h-4 fill-pink-500 text-pink-500 flex-shrink-0" />
                    </Link>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Upcoming trips */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sky-500" /> Upcoming trips
            </h2>
            {trips.length === 0 ? (
              <div className="text-center py-8">
                <Plane className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500 text-sm">No trips planned yet</p>
                <Link to="/planner" className="text-teal-600 text-sm hover:text-teal-700 mt-2 inline-block font-medium">
                  Plan your first trip →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {trips.slice(0, 5).map(t => {
                  const d = destinations.find(x => x.id === t.destinationId);
                  return (
                    <Link key={t.id} to="/planner" className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-gray-100">
                      <img src={d?.image} alt="" className="w-14 h-14 rounded-lg object-cover shadow-sm" />
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-900 font-semibold text-sm truncate">{t.title}</div>
                        <div className="text-gray-500 text-xs">
                          {new Date(t.startDate).toLocaleDateString()} • ${t.budget}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>

        {/* Settings section */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-gray-400" /> Preferences
          </h2>
          <div className="space-y-3">
            {[
              { icon: Sparkles, label: 'AI recommendations', desc: 'Personalized suggestions from TripBot', enabled: true },
              { icon: Shield, label: 'Privacy mode', desc: 'Keep your trips private', enabled: false },
              { icon: UserIcon, label: 'Email notifications', desc: 'Get updates about your trips', enabled: true },
            ].map(p => (
              <div key={p.label} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                    <p.icon className="w-4 h-4 text-teal-500" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-medium text-sm">{p.label}</div>
                    <div className="text-gray-500 text-xs">{p.desc}</div>
                  </div>
                </div>
                <div className={`w-11 h-6 rounded-full relative transition ${p.enabled ? 'bg-teal-500' : 'bg-gray-300'}`}>
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all shadow-sm ${p.enabled ? 'left-[22px]' : 'left-0.5'}`} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
