import { motion } from 'framer-motion';
import { Users, Globe, Trophy, Award } from 'lucide-react';

const steps = [
  { step: 1, title: 'BUILD YOUR\nTEAM', Icon: Users },
  { step: 2, title: 'COMPETE ACROSS\nINDIA', Icon: Globe },
  { step: 3, title: 'EARN NATIONAL\nRANKING & VALUE', Icon: Trophy },
  { step: 4, title: 'JOIN THE\nLEAGUE', Icon: Award },
];

const UserJourney: React.FC = () => {
  return (
    <section className="py-20 bg-card-dark relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[200px] bg-accent-blue/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <p className="font-inter text-primary-red text-sm tracking-widest mb-2 uppercase">User Journey</p>
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            YOUR PATH TO THE LEAGUE
          </h2>
          <p className="font-inter text-text-gray text-sm max-w-md mx-auto">
            Lorem ipsum Lorem ipsum Lorem Ipsum
          </p>
        </motion.div>

        {/* Steps */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0 mt-16">
          {steps.map((step, index) => (
            <div key={step.step} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col items-center"
              >
                {/* Circle Icon */}
                <div className="relative">
                  <div className="w-24 h-24 rounded-full border-2 border-accent-blue/50 flex items-center justify-center bg-card-dark shadow-blue-glow">
                    <div className="w-20 h-20 rounded-full border border-accent-blue/30 flex items-center justify-center bg-black/50">
                      <step.Icon size={32} className="text-accent-blue" />
                    </div>
                  </div>
                </div>

                {/* Label */}
                <div className="mt-4 text-center">
                  <p className="font-orbitron text-xs text-primary-red font-semibold mb-1">
                    STEP {step.step}
                  </p>
                  <p className="font-inter text-xs text-white font-medium whitespace-pre-line leading-4">
                    {step.title}
                  </p>
                </div>
              </motion.div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block w-16 lg:w-24 h-px bg-gradient-to-r from-accent-blue/50 to-accent-blue/20 mx-2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserJourney;
