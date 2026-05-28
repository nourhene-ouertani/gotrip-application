import { motion } from 'framer-motion';

interface LogoProps {
  size?: number;
  withText?: boolean;
  className?: string;
  variant?: 'light' | 'dark';
}

export default function Logo({ size = 40, withText = true, className = '', variant = 'dark' }: LogoProps) {
  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-slate-900' : 'text-white';
  const gradientText = 'bg-gradient-to-r from-teal-500 via-orange-500 to-pink-500 bg-clip-text text-transparent';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.div
        whileHover={{ rotate: -10, scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        {/* Modern Pro Logo SVG */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" /> {/* Teal */}
              <stop offset="50%" stopColor="#f97316" /> {/* Orange */}
              <stop offset="100%" stopColor="#ec4899" /> {/* Pink */}
            </linearGradient>
          </defs>
          {/* Abstract Globe/Path */}
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#logoGrad)" strokeWidth="8" opacity="0.2" />
          <path d="M 20 50 Q 50 20 80 50 T 20 50" fill="none" stroke="url(#logoGrad)" strokeWidth="6" strokeLinecap="round" />
          <path d="M 50 20 Q 80 50 50 80 T 50 20" fill="none" stroke="url(#logoGrad)" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
          {/* Plane Icon */}
          <path d="M 65 35 L 35 65 L 45 55 L 30 50 L 65 35 Z" fill="url(#logoGrad)" />
        </svg>
      </motion.div>

      {withText && (
        <div className="flex flex-col leading-none">
          <span className={`font-black tracking-tight text-2xl ${textColor}`}>
            Go<span className={gradientText}>Trip</span>
          </span>
        </div>
      )}
    </div>
  );
}
