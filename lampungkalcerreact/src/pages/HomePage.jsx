import { useRef } from 'react';
import { Link } from 'react-router-dom';
import SimpleStaticMap from '../components/SimpleStaticMap';

const HomePage = () => {
  console.log('🏠 HomePage component rendering successfully - Interactive Map should be visible!');
  const aboutRef = useRef(null);
  const mapRef = useRef(null);

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] mt-20 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1604537466158-719b1972feb8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Penari Lampung" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/30 flex flex-col justify-center items-start md:items-center px-5 md:px-10 lg:px-0 lg:pl-[10%] text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-playfair mb-4 max-w-2xl lg:max-w-3xl text-left md:text-center lg:text-left animate-fadeInUp">
            Selamat Datang di Lampung Kalcer
          </h1>
          <p className="text-lg md:text-xl font-light max-w-xl lg:max-w-2xl mb-6 text-left md:text-center lg:text-left opacity-90 animate-fadeInUp animation-delay-200">
            Jelajahi kekayaan budaya, wisata, dan kuliner khas Provinsi Lampung
          </p>
          <button 
            onClick={scrollToAbout}
            className="btn btn-primary animate-fadeInUp animation-delay-400"
          >
            Mulai Eksplorasi
          </button>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 px-5 md:px-10 max-w-6xl mx-auto fade-in">
        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark-red mb-8 relative inline-block">
          Tentang Lampung Kalcer
          <span className="absolute bottom-[-10px] left-0 w-16 h-1 bg-gold"></span>
        </h2>
        <p className="text-lg text-text-light leading-relaxed max-w-3xl">
          Lampung Kalcer adalah portal informasi lengkap tentang Provinsi Lampung. Kami menyajikan berbagai aspek menarik 
          tentang Lampung mulai dari wisata alam yang memukau, keanekaragaman budaya, kuliner lezat, hingga tradisi unik 
          yang telah diwariskan secara turun temurun. Melalui platform ini, kami ingin mengenalkan keindahan Lampung 
          kepada masyarakat luas dan melestarikan budaya asli Lampung.
        </p>
      </section>

      {/* Interactive Map Section */}
      <section ref={mapRef} className="py-20 px-5 md:px-10 bg-light-gray fade-in">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark-red mb-2 relative inline-block">
            Peta Interaktif Provinsi Lampung
            <span className="absolute bottom-[-10px] left-0 w-16 h-1 bg-gold"></span>
          </h2>
          <p className="text-text-light mb-8 font-semibold">KLIK PADA TOMBOL MERAH DI PETA INTERAKTIF UNTUK MENJELAJAHI KEINDAHAN DAN KEKAYAAN BUDAYA SETIAP DAERAH DI PROVINSI LAMPUNG!</p>
          
          <SimpleStaticMap />
        </div>
      </section>
    </div>
  );
};

export default HomePage;