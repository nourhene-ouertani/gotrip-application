import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, AlertCircle, Loader2, Plane, Map } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/home');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = async () => {
    setLoading(true);
    try {
      await login('demo@gotrip.com', 'demo1234');
      navigate('/home');
    } catch {
      try {
        const { AuthDB } = await import('../services/db');
        await AuthDB.register('demo@gotrip.com', 'demo1234', 'Demo User');
        await login('demo@gotrip.com', 'demo1234');
        navigate('/home');
      } catch (err: any) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 relative overflow-hidden">
      {/* LEFT: Beautiful sunset photo — blue/orange tones */}
      <div className="relative hidden lg:block overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
          alt="Sunset over the ocean"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Nude/warm overlay — blue top, orange bottom */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/70 via-blue-900/40 to-orange-900/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(249,115,22,0.35),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.3),transparent_60%)]" />

        {/* Animated blobs */}
        <div className="blob w-[320px] h-[320px] bg-orange-400 top-[15%] left-[10%] opacity-40" />
        <div className="blob w-[320px] h-[320px] bg-sky-400 bottom-[15%] right-[10%] opacity-40" style={{ animationDelay: '3s' }} />

        {/* Planes flying */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="fly-across absolute top-[25%] text-3xl opacity-60">✈️</div>
          <div className="fly-across absolute top-[55%] text-2xl opacity-40" style={{ animationDelay: '6s', animationDuration: '20s' }}>✈️</div>
        </div>

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
               <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-white tracking-tight">
              Go<span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Trip</span>
            </span>
          </Link>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-strong text-xs text-orange-100 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-300 animate-pulse" />
                AI-powered travel planning
              </div>
              <h1 className="text-5xl font-bold mb-3 leading-tight">
                Chase the horizon.<br />
                <span className="bg-gradient-to-r from-sky-300 via-amber-200 to-orange-300 bg-clip-text text-transparent">
                  Let AI plan the journey.
                </span>
              </h1>
              <p className="text-lg text-white/85 max-w-md">
                Plan smarter with AI, explore interactive maps, and discover your perfect destination.
              </p>

              <div className="mt-8 flex gap-6">
                {[
                  { icon: Map, label: '8+ destinations', color: 'text-sky-300' },
                  { icon: Plane, label: 'AI itineraries', color: 'text-orange-300' },
                  { icon: LogIn, label: 'Live weather', color: 'text-amber-300' },
                ].map(s => (
                  <div key={s.label} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg glass-strong flex items-center justify-center">
                      <s.icon className={`w-4 h-4 ${s.color}`} />
                    </div>
                    <span className="text-sm text-white/90">{s.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* RIGHT: Form — nude/calm blue/orange */}
      <div className="relative flex items-center justify-center px-6 py-12 bg-gradient-to-br from-slate-950 via-blue-950/40 to-orange-950/30">
        <div className="blob w-[400px] h-[400px] bg-sky-500 top-[-100px] right-[-100px] opacity-30" />
        <div className="blob w-[400px] h-[400px] bg-orange-500 bottom-[-100px] left-[-100px] opacity-25" style={{ animationDelay: '3s' }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-md"
        >
          {/* Mobile-only logo */}
          <div className="flex justify-center mb-6 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                 <Plane className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Go<span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Trip</span>
              </span>
            </div>
          </div>

          <div className="glass-strong rounded-3xl p-8 shadow-2xl border border-white/10">
            <div className="text-center mb-8">
              <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 via-blue-500 to-orange-500 items-center justify-center mb-4 shadow-xl shadow-orange-500/30">
                <LogIn className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">Welcome back</h1>
              <p className="text-gray-400 mt-2 text-sm">Sign in to continue your journey</p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm mb-4"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-glow w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-5 h-5 mx-auto animate-spin" /> : 'Sign in'}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-gray-500">OR</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <button
              onClick={demoLogin}
              disabled={loading}
              className="btn-glow w-full py-3 rounded-xl text-white font-medium glass hover:bg-white/10 transition disabled:opacity-60 border border-white/10"
            >
              ✨ Try with demo account
            </button>

            <p className="text-center mt-6 text-sm text-gray-400">
              New to GoTrip?{' '}
              <Link to="/register" className="gradient-text-warm font-semibold hover:opacity-80">
                Create an account
              </Link>
            </p>
          </div>

          <p className="text-center mt-4 text-xs text-gray-500">
            By signing in, you agree to our Terms & Privacy Policy
          </p>
        </motion.div>
      </div>
    </div>
  );
}
