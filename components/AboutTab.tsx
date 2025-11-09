
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-3xl font-bold text-white mb-4 border-b-2 border-red-600 pb-2 inline-block">{children}</h2>
);

const AboutTab: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <SectionTitle>Nossa História</SectionTitle>
      <div className="space-y-6 text-gray-300 leading-relaxed">
        <p>
          A Seven Bike House nasceu em 2010 do sonho de um grupo de amigos apaixonados por ciclismo. O que começou como uma pequena oficina de garagem, com mais paixão do que ferramentas, rapidamente se tornou o ponto de encontro para ciclistas da região.
        </p>
        <p>
          Com o passar dos anos, investimos em conhecimento, equipamentos de ponta e, principalmente, em um atendimento que entende as necessidades de cada ciclista, seja ele um iniciante ou um atleta profissional. Hoje, a Seven Bike House é mais do que uma loja: é uma comunidade, um lar para todos que amam a liberdade sobre duas rodas.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-4 text-white">Como Começamos</h3>
          <img 
            src="https://picsum.photos/seed/storebefore/600/400" 
            alt="Loja antiga" 
            className="rounded-lg shadow-lg shadow-red-900/30 w-full h-auto object-cover"
          />
          <p className="mt-2 text-gray-400 italic">Nossa primeira oficina, 2010.</p>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-4 text-white">Nossa Estrutura Atual</h3>
          <img 
            src="https://picsum.photos/seed/storeafter/600/400" 
            alt="Loja atual" 
            className="rounded-lg shadow-lg shadow-red-900/30 w-full h-auto object-cover"
          />
          <p className="mt-2 text-gray-400 italic">A Seven Bike House hoje.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutTab;
