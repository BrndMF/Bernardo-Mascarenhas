
import React, { useState, useMemo } from 'react';
import { WORKSHOP_SERVICES } from '../constants';

const WorkshopTab: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = useMemo(() => {
    if (!searchTerm) {
      return WORKSHOP_SERVICES;
    }
    return WORKSHOP_SERVICES.filter(service =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-6 border-b-2 border-red-600 pb-2 inline-block">Nossa Oficina</h2>
      <p className="text-gray-300 mb-6 max-w-3xl">
        Equipada com as melhores ferramentas e profissionais qualificados, nossa oficina está pronta para cuidar da sua bicicleta com a máxima atenção e qualidade.
      </p>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Pesquisar por serviço..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md bg-gray-800 border border-gray-600 text-white rounded-md p-3 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
        />
      </div>

      <div className="space-y-4">
        {filteredServices.length > 0 ? (
          filteredServices.map(service => (
            <div key={service.id} className="bg-dark-gray p-6 rounded-lg shadow-md hover:bg-gray-800 transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-white">{service.name}</h3>
                  <p className="text-gray-400 mt-1">{service.description}</p>
                </div>
                {service.price && (
                  <p className="text-lg font-semibold text-red-500 ml-4 whitespace-nowrap">
                    {service.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center py-8">Nenhum serviço encontrado com o termo "{searchTerm}".</p>
        )}
      </div>
    </div>
  );
};

export default WorkshopTab;
