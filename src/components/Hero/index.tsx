import { motion } from 'framer-motion';
import heroArena from '../../assets/hero-arena.png';

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center overflow-hidden pt-[80px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroArena}
          alt="Robotics Arena"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Announcement Bar */}
      <div className="absolute top-[80px] left-0 right-0 bg-primary-red/90 backdrop-blur-sm py-2 z-10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <p className="font-inter text-white text-xs sm:text-sm">
            🔴 LIVE | Episode 14 : Bengaluru Regionals
          </p>
          <a href="#" className="font-inter text-white text-xs sm:text-sm underline hover:no-underline">
            WATCH LIVE
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <h1 className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            INDIA'S ULTIMATE<br />
            ROBOTICS ARENA
          </h1>
          <p className="font-inter text-text-gray text-base sm:text-lg mb-8 max-w-lg">
            Build Compete Rank The National<br />
            Ecosystem for Robotics Arena
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="font-inter text-sm font-semibold text-white bg-primary-red hover:bg-primary-red-hover px-8 py-3 rounded border border-primary-red transition-colors duration-300 tracking-wider"
            >
              CREATE ACCOUNT
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="font-inter text-sm font-semibold text-white bg-transparent hover:bg-white/10 px-8 py-3 rounded border border-white/30 transition-colors duration-300 tracking-wider"
            >
              EXPLORE EVENTS
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
