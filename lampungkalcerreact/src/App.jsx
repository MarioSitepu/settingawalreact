import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WonderfulPage from './pages/WonderfulPage';
import LanguagesPage from './pages/LanguagesPage';
import DressesPage from './pages/DressesPage';
import VideoPage from './pages/VideoPage';
import RegionPage from './pages/RegionPage';

function App() {
  return (
    <Router>
      <div className="font-poppins bg-white text-text overflow-x-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wonderful" element={<WonderfulPage />} />
          <Route path="/languages" element={<LanguagesPage />} />
          <Route path="/dresses" element={<DressesPage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/region/:regionName" element={<RegionPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;