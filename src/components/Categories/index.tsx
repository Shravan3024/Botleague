import { motion } from 'framer-motion';
import { Castle, GraduationCap, Cog, Brain, ArrowRight } from 'lucide-react';

const categoryData = [
  {
    Icon: Castle,
    title: 'MINI\nMAKERS',
    description: 'Where Creativity Meets Logic.',
  },
  {
    Icon: GraduationCap,
    title: 'JUNIOR\nINNOVATORS',
    description: 'Engineering & Strategy Fundamentals.',
  },
  {
    Icon: Cog,
    title: 'YOUNG\nENGINEERS',
    description: 'Advanced Wireless & Autonomous Control.',
  },
  {
    Icon: Brain,
    title: 'ROBO\nMINDS',
    description: 'Elite Professional Sports & Robotics.',
  },
];

const Categories: React.FC = () => {
  return (
    <section className="py-20 bg-card-dark">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-16"
        >
          CATEGORIES
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryData.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -8,
                boxShadow: '0 0 20px rgba(255, 77, 77, 0.3)',
                borderColor: '#FF4D4D',
              }}
              className="bg-card border border-border rounded-lg p-6 cursor-pointer transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-lg bg-primary-red/10 border border-primary-red/30 flex items-center justify-center mb-6 group-hover:bg-primary-red/20 transition-colors duration-300">
                <category.Icon size={28} className="text-primary-red" />
              </div>

              {/* Title */}
              <h3 className="font-orbitron text-white text-sm font-bold mb-2 whitespace-pre-line tracking-wider leading-5">
                {category.title}
              </h3>

              {/* Description */}
              <p className="font-inter text-text-gray text-xs mb-6 leading-relaxed">
                {category.description}
              </p>

              {/* Learn More */}
              <a
                href="#"
                className="inline-flex items-center gap-2 font-inter text-primary-red text-xs font-medium hover:gap-3 transition-all duration-300 tracking-wide"
              >
                LEARN MORE <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
