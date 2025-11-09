
import React, { useState } from 'react';
import { Tab } from './types';
import Header from './components/Header';
import AboutTab from './components/AboutTab';
import ShowroomTab from './components/ShowroomTab';
import WorkshopTab from './components/WorkshopTab';
import BikeFitTab from './components/BikeFitTab';
import ContactTab from './components/ContactTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('about');

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return <AboutTab />;
      case 'showroom':
        return <ShowroomTab />;
      case 'workshop':
        return <WorkshopTab />;
      case 'bikefit':
        return <BikeFitTab />;
      case 'contact':
        return <ContactTab />;
      default:
        return <AboutTab />;
    }
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderContent()}
        </div>
      </main>
      <footer className="bg-dark-gray text-center py-4 mt-8">
        <p>&copy; {new Date().getFullYear()} Seven Bike House. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default App;