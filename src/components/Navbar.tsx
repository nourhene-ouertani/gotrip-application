import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Wand2, Map, BookOpen, Calendar, Plane, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const isLanding = location.pathname === '/';

  const navLinkClass = isLanding 
    ? "text-white/90 hover:text-white font-medium text-sm flex items-center gap-2 transition-colors"
    : "text-gray-300 hover:text-white font-medium text-sm flex items-center gap-2 transition-colors";

  const handleNavClick = (e: React.MouseEvent) => {
    if (isLanding && !user) {
      e.preventDefault();
      window.location.href = '/login';
    }
  };

  const getNavLink = (path: string) => {
    if (isLanding && !user) return '/login';
    return path;
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between max-w-[1920px] mx-auto left-0 right-0 transition-colors duration-300 ${
        isLanding ? 'bg-transparent' : 'bg-slate-900/95 backdrop-blur-xl border-b border-white/10'
      }`}
    >
      <Link to={user ? '/home' : '/'} className="flex items-center gap-3 group">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
           <Plane className="w-5 h-5 text-white" />
        </div>
        <span className="text-2xl font-black text-white tracking-tight">
          Go<span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Trip</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link to={getNavLink('/home')} className={navLinkClass} onClick={handleNavClick}><Home className="w-4 h-4" /> Home</Link>
        <Link to={getNavLink('/ai-planner')} className={navLinkClass} onClick={handleNavClick}><Wand2 className="w-4 h-4" /> AI Planner</Link>
        <Link to={getNavLink('/explore')} className={navLinkClass} onClick={handleNavClick}><Map className="w-4 h-4" /> Explore</Link>
        <Link to={getNavLink('/inspiration')} className={navLinkClass} onClick={handleNavClick}><BookOpen className="w-4 h-4" /> Inspiration</Link>
        <Link to={getNavLink('/planner')} className={navLinkClass} onClick={handleNavClick}><Calendar className="w-4 h-4" /> Trips</Link>
        {user && <Link to="/profile" className={navLinkClass}><User className="w-4 h-4" /> Profile</Link>}
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <button onClick={logout} className="text-gray-300 hover:text-white font-medium text-sm flex items-center gap-2 transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="text-white/90 hover:text-white font-medium text-sm transition-colors">
              Sign in
            </Link>
            <Link 
              to="/register" 
              className="px-5 py-2.5 rounded-full bg-white text-slate-900 font-bold text-sm hover:bg-gray-100 transition-colors shadow-lg"
            >
              Get started
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  );
}
