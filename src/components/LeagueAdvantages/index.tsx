import { motion } from 'framer-motion';
import { Award, Scale, Briefcase, Zap } from 'lucide-react';
import leaderboardPreview from '../../assets/leaderboard-preview.png';

const advantages = [
  {
    Icon: Award,
    title: 'NATIONAL RECOGNITION',
    description: '',
  },
  {
    Icon: Scale,
    title: 'FAIR JUDGING',
    description: '',
  },
  {
    Icon: Briefcase,
    title: 'CAREER OPS',
    description: '"Bridge the gap between arena victories and top-tier tech placements."',
  },
  {
    Icon: Zap,
    title: 'HIGH - ENERGY ECO',
    description: '"Join a nationwide community of elite innovators and robotics athletes."',
  },
];

const LeagueAdvantages: React.FC = () => {
  return (
    <section className="py-20 bg-card-dark">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-orbitron text-primary-red text-sm tracking-widest mb-2 uppercase">
            WHY REGISTER ?
          </p>
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            THE LEAGUE ADVANTAGE
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Advantages List */}
          <div className="space-y-6">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary-red/30 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-red/10 flex items-center justify-center flex-shrink-0">
                  <advantage.Icon size={20} className="text-primary-red" />
                </div>
                <div>
                  <h3 className="font-orbitron text-white text-sm font-bold tracking-wide">
                    {advantage.title}
                  </h3>
                  {advantage.description && (
                    <p className="font-inter text-text-gray text-xs mt-1 leading-relaxed">
                      {advantage.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right - Leaderboard Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src={leaderboardPreview}
              alt="Leaderboard Preview"
              className="w-full max-w-md rounded-lg border border-border"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LeagueAdvantages;
