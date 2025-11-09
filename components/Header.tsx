
import React, { useState } from 'react';
import { Tab } from '../types';
import Logo from './Logo';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const NavLink: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  isMobile?: boolean;
}> = ({ label, isActive, onClick, isMobile = false }) => {
  const activeClasses = 'bg-red-600 text-white';
  const inactiveClasses = 'text-gray-300 hover:bg-gray-700 hover:text-white';
  const mobileClasses = 'block px-3 py-2 rounded-md text-base font-medium';
  const desktopClasses = 'px-3 py-2 rounded-md text-sm font-medium';

  return (
    <button
      onClick={onClick}
      className={`${isMobile ? mobileClasses : desktopClasses} transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {label}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (tab: Tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-dark-gray/80 backdrop-blur-sm fixed w-full z-20 top-0 shadow-md shadow-red-600/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Logo className="h-10 w-10 text-red-600" />
            </div>
            <span className="text-white text-xl font-bold ml-3">Seven Bike House</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink label="Sobre Nós" isActive={activeTab === 'about'} onClick={() => handleNavClick('about')} />
              <NavLink label="Contato" isActive={activeTab === 'contact'} onClick={() => handleNavClick('contact')} />
              <NavLink label="Showroom" isActive={activeTab === 'showroom'} onClick={() => handleNavClick('showroom')} />
              <NavLink label="Oficina" isActive={activeTab === 'workshop'} onClick={() => handleNavClick('workshop')} />
              <NavLink label="Bike Fit" isActive={activeTab === 'bikefit'} onClick={() => handleNavClick('bikefit')} />
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-dark-gray">
          <NavLink label="Sobre Nós" isActive={activeTab === 'about'} onClick={() => handleNavClick('about')} isMobile={true} />
          <NavLink label="Contato" isActive={activeTab === 'contact'} onClick={() => handleNavClick('contact')} isMobile={true} />
          <NavLink label="Showroom" isActive={activeTab === 'showroom'} onClick={() => handleNavClick('showroom')} isMobile={true} />
          <NavLink label="Oficina" isActive={activeTab === 'workshop'} onClick={() => handleNavClick('workshop')} isMobile={true} />
          <NavLink label="Bike Fit" isActive={activeTab === 'bikefit'} onClick={() => handleNavClick('bikefit')} isMobile={true} />
        </div>
      </div>
    </header>
  );
};

export default Header;