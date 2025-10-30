
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToContacts = () => {
    const contactsSection = document.getElementById('contacts');
    if (contactsSection) {
      contactsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="text-xl font-light text-white tracking-wider hover:text-gray-300 transition-colors duration-300 cursor-pointer">SHER</div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-400 hover:text-white transition-all duration-300 font-light relative group">
              Главная
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/portfolio" className="text-gray-400 hover:text-white transition-all duration-300 font-light relative group">
              Портфолио
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/cv" className="text-gray-400 hover:text-white transition-all duration-300 font-light relative group">
              CV
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/contacts" className="text-gray-400 hover:text-white transition-all duration-300 font-light relative group">
              Контакты
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          <button
            className="md:hidden text-white hover:text-gray-300 transition-all duration-300 p-2 rounded-lg hover:bg-white/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`}></i>
          </button>
        </div>

        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <nav className="mt-6 pb-6 border-t border-white/10 pt-6">
            <div className="flex flex-col space-y-6 pt-8">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors text-lg" onClick={() => setIsMenuOpen(false)}>
                Главная
              </Link>
              <Link to="/portfolio" className="text-gray-400 hover:text-white transition-colors text-lg" onClick={() => setIsMenuOpen(false)}>
                Портфолио
              </Link>
              <Link to="/cv" className="text-gray-400 hover:text-white transition-colors text-lg" onClick={() => setIsMenuOpen(false)}>
                CV
              </Link>
              <Link to="/contacts" className="text-gray-400 hover:text-white transition-colors text-lg" onClick={() => setIsMenuOpen(false)}>
                Контакты
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
