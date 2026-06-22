import { motion } from 'framer-motion';
import { upcomingEvents, pastResults } from '../../data';

const CompetitionEvents: React.FC = () => {
  return (
    <section id="events" className="py-20 bg-black">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-12"
        >
          COMPETITIONS & EVENTS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Live Now Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <h3 className="font-orbitron text-lg font-semibold text-white">LIVE NOW</h3>
              <span className="w-2 h-2 bg-primary-red rounded-full animate-pulse" />
            </div>

            {/* Tournament Bracket */}
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-card-dark border border-border rounded p-3">
                <span className="font-inter text-sm text-white">Bengaluru Regionals</span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-red rounded-full animate-pulse" />
                  <span className="text-primary-red text-xs font-inter">LIVE</span>
                </div>
              </div>

              {/* Bracket Lines */}
              <div className="relative pl-4">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
                <div className="space-y-2 py-2">
                  {['Team Alpha vs Team Beta', 'Team Gamma vs Team Delta', 'Team Epsilon vs Team Zeta', 'Team Eta vs Team Theta'].map((match, i) => (
                    <div
                      key={i}
                      className="relative bg-card-dark border border-border rounded p-2.5 pl-4 text-xs font-inter text-text-gray"
                    >
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-px bg-border -ml-4" />
                      {match}
                    </div>
                  ))}
                </div>
              </div>

              {/* Semi-finals / Finals bracket  */}
              <div className="relative pl-8 mt-2">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                <div className="space-y-2 py-2">
                  {['Semi Final 1', 'Semi Final 2'].map((match, i) => (
                    <div
                      key={i}
                      className="relative bg-card-dark border border-border rounded p-2.5 pl-4 text-xs font-inter text-text-gray"
                    >
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-px bg-border -ml-4" />
                      {match}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative pl-12 mt-2">
                <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
                <div className="relative bg-primary-red/20 border border-primary-red rounded p-2.5 pl-4 text-xs font-inter text-primary-red font-semibold">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-px bg-primary-red -ml-4" />
                  🏆 FINALS
                </div>
              </div>
            </div>
          </motion.div>

          {/* Upcoming Events Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <h3 className="font-orbitron text-lg font-semibold text-white mb-6">UPCOMING</h3>

            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="bg-card-dark border border-border rounded-lg p-4"
                >
                  <h4 className="font-inter text-white font-medium mb-3">{event.title}</h4>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div>
                      <p className="text-[10px] text-text-gray font-inter uppercase">Date</p>
                      <p className="text-xs text-white font-inter">{event.date}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-gray font-inter uppercase">Location</p>
                      <p className="text-xs text-white font-inter">{event.location}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-gray font-inter uppercase">Category</p>
                      <p className="text-xs text-white font-inter">{event.category}</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full bg-primary-red hover:bg-primary-red-hover text-white text-sm font-inter font-medium py-2.5 rounded transition-colors duration-300"
                  >
                    REGISTER
                  </motion.button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Past Results Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <h3 className="font-orbitron text-lg font-semibold text-white mb-6">PAST RESULTS</h3>

            <div className="space-y-3">
              {pastResults.map((result, index) => (
                <div
                  key={index}
                  className="bg-card-dark border border-border rounded-lg p-4"
                >
                  <h4 className="font-inter text-white font-medium text-sm">{result.title}</h4>
                  <p className="font-inter text-text-gray text-xs mt-1">{result.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompetitionEvents;
