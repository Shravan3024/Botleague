import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../../data';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-border h-[80px] flex items-center">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <div className="flex items-center">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="mr-2">
              <rect width="32" height="32" rx="4" fill="#FF4D4D" />
              <path d="M8 10h4v4H8zM14 10h4v4h-4zM20 10h4v4h-4zM8 18h4v4H8zM14 18h4v4h-4zM20 18h4v4h-4z" fill="white" />
            </svg>
            <span className="font-orbitron text-white font-bold text-lg tracking-wider">
              BOT<span className="text-primary-red">LEAGUE</span>
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-orbitron text-sm text-text-gray hover:text-white transition-colors duration-300 tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="font-inter text-sm text-white border border-border px-5 py-2 rounded hover:border-text-gray transition-colors duration-300">
            Login
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="font-inter text-sm text-white bg-primary-red hover:bg-primary-red-hover px-5 py-2 rounded font-medium transition-colors duration-300"
          >
            Register Now
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-[80px] left-0 right-0 bg-black/95 backdrop-blur-sm border-b border-border md:hidden"
        >
          <div className="flex flex-col px-6 py-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-orbitron text-sm text-text-gray hover:text-white transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
              <button className="font-inter text-sm text-white border border-border px-5 py-2 rounded">
                Login
              </button>
              <button className="font-inter text-sm text-white bg-primary-red px-5 py-2 rounded font-medium">
                Register Now
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
