import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, TrendingUp, Heart, Clock, ArrowRight, Compass } from 'lucide-react';

export default function Inspiration() {
  const articles = [
    {
      id: 1,
      title: '10 Hidden Gems in Southeast Asia',
      excerpt: 'Discover off-the-beaten-path destinations that will blow your mind',
      image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=80',
      category: 'Adventure',
      readTime: '5 min',
      gradient: 'from-teal-500 to-sky-500',
    },
    {
      id: 2,
      title: 'Ultimate Packing Guide for Europe',
      excerpt: 'Pack smart for a 2-week European adventure with our expert tips',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
      category: 'Tips',
      readTime: '8 min',
      gradient: 'from-orange-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Best Street Food Cities in the World',
      excerpt: 'From Bangkok to Mexico City, eat your way around the globe',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      category: 'Food',
      readTime: '6 min',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      id: 4,
      title: 'Solo Travel: Safety Tips for Women',
      excerpt: 'Empowering guide for women traveling alone with confidence',
      image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
      category: 'Safety',
      readTime: '7 min',
      gradient: 'from-sky-500 to-blue-500',
    },
    {
      id: 5,
      title: 'Budget Travel: $50/day Challenge',
      excerpt: 'How to travel the world on a shoestring budget without sacrificing fun',
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
      category: 'Budget',
      readTime: '10 min',
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      id: 6,
      title: 'Digital Nomad Hotspots 2026',
      excerpt: 'Best cities for remote workers with great WiFi and low cost of living',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      category: 'Remote Work',
      readTime: '9 min',
      gradient: 'from-fuchsia-500 to-purple-500',
    },
  ];

  const tips = [
    { icon: '🎒', title: 'Pack Light', desc: 'Roll clothes, use packing cubes, and bring versatile pieces' },
    { icon: '💳', title: 'Money Matters', desc: 'Notify your bank, carry multiple cards, use local ATMs' },
    { icon: '📱', title: 'Stay Connected', desc: 'Get a local SIM or eSIM for data abroad' },
    { icon: '🏥', title: 'Health First', desc: 'Travel insurance is essential, pack basic meds' },
    { icon: '📸', title: 'Capture Memories', desc: 'Backup photos daily, bring extra batteries' },
    { icon: '🗺️', title: 'Offline Maps', desc: 'Download maps before you go for navigation without data' },
  ];

  return (
    <div className="min-h-screen bg-aurora-soft">
      <div className="absolute inset-0 bg-aurora -z-10 opacity-40" />
      <div className="blob w-[400px] h-[400px] bg-teal-500 top-[10%] left-[5%] -z-10" />
      <div className="blob w-[400px] h-[400px] bg-pink-500 bottom-[10%] right-[5%] -z-10" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-teal-200 mb-3">
            <BookOpen className="w-3 h-3" /> Travel Inspiration
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Stories, tips & <span className="bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent">adventures</span>
          </h1>
          <p className="text-gray-300 mt-2 text-lg max-w-2xl">
            Get inspired by travel stories, expert tips, and destination guides from our community.
          </p>
        </motion.div>

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="relative glass-strong rounded-3xl overflow-hidden group cursor-pointer">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80"
                  alt="Featured"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-950/50" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-teal-500 to-orange-500 text-white text-xs font-bold">
                  ⭐ FEATURED
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-teal-300 font-semibold">ADVENTURE</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> 12 min read
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-teal-300 transition-all">
                  The Ultimate Road Trip Guide
                </h2>
                <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                  Everything you need to know before hitting the open road — from route planning to essential gear, safety tips, and hidden gems along the way.
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-orange-500 flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">Alex Thompson</div>
                    <div className="text-xs text-gray-400">Travel Writer • 3 days ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Tips */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-orange-400" /> Quick Travel Tips
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tips.map((tip, i) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-5 card-lift"
              >
                <div className="text-4xl mb-3">{tip.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">{tip.title}</h3>
                <p className="text-gray-300 text-sm">{tip.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Articles Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-pink-400" /> Trending Articles
            </h2>
            <button className="text-sm text-teal-300 hover:text-white flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card-lift glass rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  <div className={`absolute top-3 left-3 px-2 py-1 rounded-full bg-gradient-to-r ${article.gradient} text-white text-[10px] font-bold`}>
                    {article.category}
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full glass-strong flex items-center justify-center hover:scale-110 transition">
                    <Heart className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    {article.readTime} read
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-teal-300 transition-all line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-300 text-sm line-clamp-2 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-teal-300 font-semibold">Read more</span>
                    <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-teal-300 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-center bg-gradient-to-br from-teal-500 via-orange-500 to-pink-500 shadow-2xl shadow-orange-500/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
            <div className="relative">
              <Compass className="w-10 h-10 text-white/90 mx-auto mb-3" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Ready to start your adventure?
              </h2>
              <p className="text-white/85 text-lg max-w-2xl mx-auto mb-6">
                Let our AI plan your perfect trip based on your preferences and budget.
              </p>
              <Link
                to="/ai-planner"
                className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl text-orange-600 bg-white font-bold text-base shadow-xl hover:shadow-2xl transition"
              >
                Plan with AI <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
