import { Link } from 'react-router-dom';
import { Globe, Send, Camera, Plane } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                 <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                Go<span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Trip</span>
              </span>
            </Link>
            <p className="text-gray-500 max-w-md text-sm leading-relaxed">
              Plan smarter, travel better. GoTrip combines AI-powered planning with real-time data to craft your perfect adventure.
            </p>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-3 text-sm">Product</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/explore" className="hover:text-teal-600 transition">Explore</Link></li>
              <li><Link to="/planner" className="hover:text-teal-600 transition">Trip Planner</Link></li>
              <li><Link to="/home" className="hover:text-teal-600 transition">AI Assistant</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-3 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-teal-600 transition">About</a></li>
              <li><a href="#" className="hover:text-teal-600 transition">Privacy</a></li>
              <li><a href="#" className="hover:text-teal-600 transition">Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2026 GoTrip. Crafted with ✈️ for travelers worldwide.</p>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-lg bg-slate-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-teal-600 hover:border-teal-200 transition">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-slate-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-teal-600 hover:border-teal-200 transition">
              <Send className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-slate-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-teal-600 hover:border-teal-200 transition">
              <Camera className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
