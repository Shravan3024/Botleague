import { motion } from 'framer-motion';
import roboRace from '../../assets/robo-race.png';
import lineFollower from '../../assets/line-follower.png';
import rcRacing from '../../assets/rc-racing.png';
import fpvDrone from '../../assets/fpv-drone.png';
import roboHockey from '../../assets/robo-hockey.png';
import roboWar from '../../assets/robo-war.png';

const disciplines = [
  { title: 'Robo Race', image: roboRace },
  { title: 'Line Follower', image: lineFollower },
  { title: 'RC Racing', image: rcRacing },
  { title: 'FPV Drone Racing &\nAeromodelling', image: fpvDrone },
  { title: 'Robo Hockey', image: roboHockey },
  { title: 'Robo War', image: roboWar },
];

const Disciplines: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-inter text-text-gray text-sm tracking-widest mb-2 uppercase">
            Sports
          </p>
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            COMPETITION DISCIPLINES
          </h2>
        </motion.div>

        {/* First Row - 4 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {disciplines.slice(0, 4).map((discipline, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group rounded-lg overflow-hidden cursor-pointer aspect-[4/3]"
            >
              <img
                src={discipline.image}
                alt={discipline.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-inter text-white text-sm font-medium whitespace-pre-line">
                  {discipline.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Second Row - 2 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:w-1/2">
          {disciplines.slice(4).map((discipline, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index + 4) * 0.1 }}
              className="relative group rounded-lg overflow-hidden cursor-pointer aspect-[4/3]"
            >
              <img
                src={discipline.image}
                alt={discipline.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-inter text-white text-sm font-medium">
                  {discipline.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Disciplines;
