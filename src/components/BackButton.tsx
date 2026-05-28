import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide on main pages
  const mainPages = ['/', '/home', '/ai-planner', '/explore', '/inspiration', '/planner', '/profile', '/login', '/register'];
  if (mainPages.includes(location.pathname)) {
    return null;
  }

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => navigate(-1)}
      className="fixed top-24 left-6 z-40 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-slate-900 hover:bg-slate-50 transition-colors"
      title="Retour à la page précédente"
    >
      <ArrowLeft className="w-5 h-5" />
    </motion.button>
  );
}
