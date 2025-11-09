
import React, { useState } from 'react';
import { BIKES_DATA } from '../constants';
import { Bike } from '../types';
import BikeDetailModal from './BikeDetailModal';

const BikeCard: React.FC<{ bike: Bike; onDetailsClick: (bike: Bike) => void }> = ({ bike, onDetailsClick }) => {
  return (
    <div className="bg-dark-gray rounded-lg overflow-hidden shadow-lg hover:shadow-red-600/50 transition-shadow duration-300 flex flex-col">
      <img src={bike.images[0]} alt={`${bike.brand} ${bike.model}`} className="w-full h-56 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white">{bike.brand} {bike.model}</h3>
        <p className="text-2xl font-semibold text-red-500 mt-2">
          {bike.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>
        <div className="mt-auto pt-4">
          <button
            onClick={() => onDetailsClick(bike)}
            className="w-full bg-red-600 text-white font-bold py-2 px-4 rounded hover:bg-red-700 transition-colors"
          >
            Detalhes
          </button>
        </div>
      </div>
    </div>
  );
};

const ShowroomTab: React.FC = () => {
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);

  return (
    <div className="animate-fade-in">
       <h2 className="text-3xl font-bold text-white mb-6 border-b-2 border-red-600 pb-2 inline-block">Nosso Showroom</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {BIKES_DATA.map((bike) => (
          <BikeCard key={bike.id} bike={bike} onDetailsClick={setSelectedBike} />
        ))}
      </div>
      {selectedBike && (
        <BikeDetailModal bike={selectedBike} onClose={() => setSelectedBike(null)} />
      )}
    </div>
  );
};

export default ShowroomTab;
