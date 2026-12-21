// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedAchievements from './components/FeaturedAchievements';
import Inauguration from './components/Inauguration';
import Initiatives from './components/Initiatives';
import Team from './components/Team/team.jsx';
import AllTeam from './components/Team/allteam.jsx';
import MissionWorkflow from './components/MissionWorkflow'; // Import the new component

import './components/Team/team.css';

import Footer from './components/Footer';
import UdbhavPage from './pages/UdbhavPage';
import Udbhav2026Page from './pages/Udbhav2026Page';
import BahuVisitPage from './pages/BahuVisitPage';
import ComingSoonPage from './pages/ComingSoonPage';
import AchievementDetailPage from './pages/AchievementDetailPage';
import SocialSidebar from './components/SocialSidebar';
import Contact from './components/Contact';



const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedAchievements />
      <Inauguration />
      <Initiatives />
      <Team />
      <Contact />
      <Footer />
    </>
  );
};

// Create a wrapper component for the Mission page to include Navbar and Footer
const MissionPage = () => {
  return (
    <>
      <Navbar />
      <MissionWorkflow />
      <Footer />
    </>
  );
};

function App() {
  return (
    <div className="relative">
      {/* layout pieces shown on every page */}
      <SocialSidebar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/udbhav" element={<UdbhavPage />} />
        <Route path="/udbhav-2026" element={<Udbhav2026Page />} />
        <Route path="/udbhav2026" element={<Udbhav2026Page />} />
        <Route path="/bahu-visit" element={<BahuVisitPage />} />
        <Route path="/bahu" element={<BahuVisitPage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="/achievements/:slug" element={<AchievementDetailPage />} />
        <Route path="/team" element={<Team />} />
        <Route path="/allteam" element={<AllTeam />} />
        <Route path="/all-team" element={<AllTeam />} /> 
        
        {/* New Route for Mission & Workflow */}
        <Route path="/mission" element={<MissionPage />} />
      </Routes>
    </div>
  );
}

export default App;