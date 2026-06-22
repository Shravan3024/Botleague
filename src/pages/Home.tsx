import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CompetitionEvents from '../components/CompetitionEvents';
import UserJourney from '../components/UserJourney';
import BotLeagueInfo from '../components/BotLeagueInfo';
import Categories from '../components/Categories';
import Disciplines from '../components/Disciplines';
import LeagueAdvantages from '../components/LeagueAdvantages';
import EcosystemForms from '../components/EcosystemForms';
import Sponsors from '../components/Sponsors';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <CompetitionEvents />
      <UserJourney />
      <BotLeagueInfo />
      <Categories />
      <Disciplines />
      <LeagueAdvantages />
      <EcosystemForms />
      <Sponsors />
      <Footer />
    </div>
  );
};

export default Home;
