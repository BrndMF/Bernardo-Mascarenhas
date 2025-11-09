
import React, { useState } from 'react';
import { Bike } from '../types';

const BikeDetailModal: React.FC<{ bike: Bike; onClose: () => void }> = ({ bike, onClose }) => {
  const [mainImage, setMainImage] = useState(bike.images[0]);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-dark-gray rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl z-10"
        >
          &times;
        </button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img src={mainImage} alt="Main bike" className="w-full h-auto object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none" />
            <div className="flex space-x-2 p-4">
              {bike.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  className={`w-1/4 h-20 object-cover rounded-md cursor-pointer border-2 ${mainImage === img ? 'border-red-600' : 'border-transparent'} hover:border-red-500 transition`}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
          </div>
          <div className="p-6">
            <h2 className="text-3xl font-bold text-white">{bike.brand} {bike.model}</h2>
            <p className="text-3xl font-semibold text-red-500 my-4">
              {bike.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
            <p className="text-gray-300 mb-6">{bike.description}</p>
            <h3 className="text-xl font-semibold text-white mb-3 border-b border-gray-600 pb-2">Especificações</h3>
            <ul className="space-y-2 text-gray-400">
              {bike.specs.map((spec, index) => (
                <li key={index} className="flex justify-between">
                  <strong>{spec.label}:</strong>
                  <span>{spec.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeDetailModal;
