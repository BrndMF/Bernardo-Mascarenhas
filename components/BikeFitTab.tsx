
import React from 'react';

const BikeFitTab: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-6 border-b-2 border-red-600 pb-2 inline-block">Bike Fit Profissional</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <p>
            O Bike Fit é um processo de ajuste completo da bicicleta às medidas e necessidades do ciclista. Um posicionamento correto melhora o conforto, previne lesões e aumenta a eficiência da pedalada, permitindo que você aproveite ao máximo seu potencial.
          </p>
          <p>
            Utilizamos tecnologia de ponta e a experiência de profissionais certificados para analisar sua postura, flexibilidade e estilo de pedalada. O resultado é uma bicicleta que se torna uma extensão do seu corpo.
          </p>
          {/* Botão visível apenas em telas grandes (desktop) */}
          <div className="pt-4 hidden lg:block">
            <a 
              href="mailto:contato@sevenbikehouse.com?subject=Agendamento de Bike Fit"
              className="inline-block bg-red-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-700 transition-transform hover:scale-105"
            >
              Agende seu Bike Fit
            </a>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/bikefit1/400/300" alt="Bike Fit em andamento" className="rounded-lg shadow-lg" />
            <img src="https://picsum.photos/seed/bikefit2/400/300" alt="Medição de ciclista" className="rounded-lg shadow-lg" />
            <img src="https://picsum.photos/seed/bikefit3/400/300" alt="Ajuste de selim" className="rounded-lg shadow-lg col-span-2" />
        </div>

        {/* Botão visível apenas em telas pequenas (mobile), aparece após as imagens */}
        <div className="pt-4 lg:hidden">
            <a 
              href="mailto:contato@sevenbikehouse.com?subject=Agendamento de Bike Fit"
              className="inline-block bg-red-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-700 transition-transform hover:scale-105"
            >
              Agende seu Bike Fit
            </a>
        </div>
      </div>
    </div>
  );
};

export default BikeFitTab;