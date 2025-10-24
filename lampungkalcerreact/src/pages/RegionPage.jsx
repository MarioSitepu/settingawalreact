import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const RegionPage = () => {
  const { regionName } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleCardClick = () => {
    alert('Fitur detail akan segera tersedia!');
  };

  if (loading) {
    return (
      <div className="py-20 px-5 md:px-10 max-w-6xl mx-auto text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red mx-auto mb-4"></div>
        <p className="text-text-light">Memuat data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 px-5 md:px-10 max-w-6xl mx-auto text-center">
        <div className="text-red text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-playfair font-bold text-dark-red mb-4">Terjadi Kesalahan</h2>
        <p className="text-text-light mb-6">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="btn btn-primary"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="py-20 px-5 md:px-10 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark-red mb-8 relative inline-block">
        {regionName.replace('-', ' ')}
        <span className="absolute bottom-[-10px] left-0 w-16 h-1 bg-gold"></span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <div className="content-card bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all">
          <img 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
            alt="Tempat Wisata" 
            className="w-full h-52 object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="p-6">
            <h3 className="text-xl font-playfair font-bold text-dark-red mb-3">Tempat Wisata</h3>
            <p className="text-text-light leading-relaxed mb-4">Jelajahi destinasi wisata menakjubkan di wilayah ini</p>
            <button 
              onClick={handleCardClick}
              className="btn btn-secondary text-sm py-2 px-4"
            >
              Lihat Detail
            </button>
          </div>
        </div>
        
        <div className="content-card bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all">
          <img 
            src="https://images.unsplash.com/photo-1516339905011-7e73be5e2c5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
            alt="Tarian Tradisional" 
            className="w-full h-52 object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="p-6">
            <h3 className="text-xl font-playfair font-bold text-dark-red mb-3">Tarian Tradisional</h3>
            <p className="text-text-light leading-relaxed mb-4">Kenali berbagai tarian tradisional khas Lampung</p>
            <button 
              onClick={handleCardClick}
              className="btn btn-secondary text-sm py-2 px-4"
            >
              Lihat Detail
            </button>
          </div>
        </div>
        
        <div className="content-card bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all">
          <img 
            src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
            alt="Senjata Tradisional" 
            className="w-full h-52 object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="p-6">
            <h3 className="text-xl font-playfair font-bold text-dark-red mb-3">Senjata Tradisional</h3>
            <p className="text-text-light leading-relaxed mb-4">Pelajari sejarah senjata tradisional Lampung</p>
            <button 
              onClick={handleCardClick}
              className="btn btn-secondary text-sm py-2 px-4"
            >
              Lihat Detail
            </button>
          </div>
        </div>
        
        <div className="content-card bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all">
          <img 
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
            alt="Monumen Bersejarah" 
            className="w-full h-52 object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="p-6">
            <h3 className="text-xl font-playfair font-bold text-dark-red mb-3">Monumen Bersejarah</h3>
            <p className="text-text-light leading-relaxed mb-4">Kunjungi monumen bersejarah di wilayah ini</p>
            <button 
              onClick={handleCardClick}
              className="btn btn-secondary text-sm py-2 px-4"
            >
              Lihat Detail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegionPage;