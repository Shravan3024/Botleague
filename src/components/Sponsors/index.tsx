import { motion } from 'framer-motion';

const sponsorList = [
  { name: 'NIT DELHI', abbr: 'ND' },
  { name: 'INDIAN BIT', abbr: 'IB' },
  { name: 'NIT SILCHAR', abbr: 'NS' },
  { name: 'ROBO', abbr: 'RB' },
  { name: 'IIT BOMBAY', abbr: 'IB' },
  { name: 'Extreme Robotics', abbr: 'ER' },
  { name: 'ROBO COMPANY', abbr: 'RC' },
];

const Sponsors: React.FC = () => {
  return (
    <section className="py-20 bg-card-dark border-t border-border">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-12"
        >
          SPONSORS
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6">
          {sponsorList.map((sponsor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-4 rounded-lg hover:bg-card transition-colors duration-300 group"
            >
              {/* Sponsor Logo Placeholder */}
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center mb-3 group-hover:border-text-gray/30 transition-colors duration-300">
                <span className="font-orbitron text-text-gray text-xs font-bold">
                  {sponsor.abbr}
                </span>
              </div>
              <p className="font-inter text-text-gray text-[10px] text-center tracking-wide">
                {sponsor.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
