import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark-red text-white py-12">
      <div className="container mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center text-2xl font-semibold mb-4">
              <i className="fas fa-landmark mr-2 text-gold text-2xl"></i>
              Lampung Kalcer
            </Link>
            <p className="text-gray-300 mb-4 max-w-md">
              Jelajahi keindahan dan kekayaan budaya Lampung melalui platform digital yang informatif dan menarik.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                <i className="fab fa-youtube text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-gold transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Menu Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/wonderful" className="text-gray-300 hover:text-gold transition-colors">
                  Wonderful Lampung
                </Link>
              </li>
              <li>
                <Link to="/languages" className="text-gray-300 hover:text-gold transition-colors">
                  Languages & Food
                </Link>
              </li>
              <li>
                <Link to="/dresses" className="text-gray-300 hover:text-gold transition-colors">
                  Dresses
                </Link>
              </li>
              <li>
                <Link to="/video" className="text-gray-300 hover:text-gold transition-colors">
                  Discover Video
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-gold"></i>
                Bandar Lampung, Lampung
              </p>
              <p className="flex items-center">
                <i className="fas fa-phone mr-2 text-gold"></i>
                +62 123 456 7890
              </p>
              <p className="flex items-center">
                <i className="fas fa-envelope mr-2 text-gold"></i>
                info@lampungkalcer.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            &copy; 2024 Lampung Kalcer. Semua hak dilindungi.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-gold transition-colors text-sm">
              Kebijakan Privasi
            </a>
            <a href="#" className="text-gray-300 hover:text-gold transition-colors text-sm">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;