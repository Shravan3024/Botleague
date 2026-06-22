import { motion } from 'framer-motion';
import { benefitBlocks } from '../../data';
import roboticsIllustration from '../../assets/robotics-illustration.png';

const BotLeagueInfo: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-16"
        >
          WHAT IS BOTLEAGUE?
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefitBlocks.map((block, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <p className="font-orbitron text-primary-red text-xl font-bold mb-2">
                  {block.number}
                </p>
                <h3 className="font-orbitron text-white text-sm font-bold mb-2 tracking-wide">
                  {block.heading}
                </h3>
                <p className="font-inter text-text-gray text-xs leading-relaxed">
                  {block.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src={roboticsIllustration}
              alt="Robotics Illustration"
              className="w-full max-w-md rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BotLeagueInfo;
