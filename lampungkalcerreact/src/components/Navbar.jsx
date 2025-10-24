import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      alert(`Mencari: ${searchTerm}\nFitur pencarian akan segera tersedia!`);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${scrolled ? 'py-2 shadow-lg' : 'py-5 shadow-md'}`}>
      <div className="container mx-auto px-5 md:px-10">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center text-xl md:text-2xl font-semibold text-dark-red hover:scale-105 transition-transform">
            <i className="fas fa-landmark mr-2 text-gold text-xl md:text-2xl"></i>
            Lampung Kalcer
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-6">
              <li>
                <Link 
                  to="/"
                  className={`relative pb-1 font-medium text-sm transition-colors ${isActive('/') ? 'text-red' : 'text-text hover:text-red'}`}
                >
                  Home
                  {isActive('/') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red"></span>}
                </Link>
              </li>
              <li>
                <Link 
                  to="/wonderful"
                  className={`relative pb-1 font-medium text-sm transition-colors ${isActive('/wonderful') ? 'text-red' : 'text-text hover:text-red'}`}
                >
                  Wonderful Lampung
                  {isActive('/wonderful') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red"></span>}
                </Link>
              </li>
              <li>
                <Link 
                  to="/languages"
                  className={`relative pb-1 font-medium text-sm transition-colors ${isActive('/languages') ? 'text-red' : 'text-text hover:text-red'}`}
                >
                  Languages & Food
                  {isActive('/languages') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red"></span>}
                </Link>
              </li>
              <li>
                <Link 
                  to="/dresses"
                  className={`relative pb-1 font-medium text-sm transition-colors ${isActive('/dresses') ? 'text-red' : 'text-text hover:text-red'}`}
                >
                  Dresses
                  {isActive('/dresses') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red"></span>}
                </Link>
              </li>
              <li>
                <Link 
                  to="/video"
                  className={`relative pb-1 font-medium text-sm transition-colors ${isActive('/video') ? 'text-red' : 'text-text hover:text-red'}`}
                >
                  Discover Video
                  {isActive('/video') && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red"></span>}
                </Link>
              </li>
            </ul>
            
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search..." 
                className="py-2 pl-4 pr-10 border border-gray-300 rounded-full bg-light-gray focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all w-48 focus:w-56"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button 
                onClick={handleSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-red text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-dark-red hover:scale-110 transition-all"
              >
                <i className="fas fa-search text-sm"></i>
              </button>
            </div>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden flex flex-col p-1"
            onClick={toggleMobileMenu}
          >
            <span className={`w-6 h-0.5 bg-dark-red mb-1.5 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-dark-red mb-1.5 transition-all ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`w-6 h-0.5 bg-dark-red transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className={`md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-white shadow-lg transform transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col items-center pt-8">
          <ul className="flex flex-col items-center space-y-4 mb-8">
            <li>
              <Link 
                to="/" 
                onClick={closeMobileMenu}
                className={`font-medium ${isActive('/') ? 'text-red' : 'text-text'}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/wonderful" 
                onClick={closeMobileMenu}
                className={`font-medium ${isActive('/wonderful') ? 'text-red' : 'text-text'}`}
              >
                Wonderful Lampung
              </Link>
            </li>
            <li>
              <Link 
                to="/languages" 
                onClick={closeMobileMenu}
                className={`font-medium ${isActive('/languages') ? 'text-red' : 'text-text'}`}
              >
                Languages & Food
              </Link>
            </li>
            <li>
              <Link 
                to="/dresses" 
                onClick={closeMobileMenu}
                className={`font-medium ${isActive('/dresses') ? 'text-red' : 'text-text'}`}
              >
                Dresses
              </Link>
            </li>
            <li>
              <Link 
                to="/video" 
                onClick={closeMobileMenu}
                className={`font-medium ${isActive('/video') ? 'text-red' : 'text-text'}`}
              >
                Discover Video
              </Link>
            </li>
          </ul>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search..." 
              className="py-2 pl-4 pr-10 border border-gray-300 rounded-full bg-light-gray focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all w-56"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button 
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-red text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-dark-red hover:scale-110 transition-all"
            >
              <i className="fas fa-search text-sm"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;