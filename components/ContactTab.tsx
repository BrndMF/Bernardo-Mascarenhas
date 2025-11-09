import React from 'react';

const InfoItem: React.FC<{ icon: React.ReactNode; href?: string; children: React.ReactNode }> = ({ icon, href, children }) => {
  const content = (
    <div className="flex items-center space-x-4 text-gray-300">
      <div className="text-red-500">{icon}</div>
      <span className="flex-1">{children}</span>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block p-4 bg-dark-gray rounded-lg hover:bg-gray-800 transition-colors">
        {content}
      </a>
    );
  }

  return <div className="p-4 bg-dark-gray rounded-lg">{content}</div>;
};

const ContactTab: React.FC = () => {
  const address = "Praia da canela, 175 - Barro Preto, Mariana - MG, 35420-000";
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}`;
  const whatsappNumber = "+553188101346";
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`;

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-white mb-8 border-b-2 border-red-600 pb-2 inline-block">Fale Conosco</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-semibold text-white mb-4">Informações de Contato</h3>
            <div className="space-y-4">
              <InfoItem href={mapUrl} icon={<MapPinIcon />}>{address}</InfoItem>
              <InfoItem href="tel:+553135571346" icon={<PhoneIcon />}> (31) 3557-1346</InfoItem>
              <InfoItem href={whatsappUrl} icon={<WhatsAppIcon />}>+55 31 8810-1346</InfoItem>
              <InfoItem href="https://www.instagram.com/sevenbikehouse" icon={<InstagramIcon />}>@sevenbikehouse</InfoItem>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-white mb-4 mt-8">Horário de Funcionamento</h3>
            <div className="bg-dark-gray rounded-lg p-4 space-y-2 text-gray-300">
              <div className="flex justify-between"><span>Segunda:</span> <span>10:00 - 19:00</span></div>
              <div className="flex justify-between"><span>Terça a Sexta:</span> <span>09:00 - 19:00</span></div>
              <div className="flex justify-between"><span>Sábado:</span> <span>09:00 - 13:00</span></div>
              <div className="flex justify-between"><span>Domingo:</span> <span>Fechado</span></div>
            </div>
          </div>
        </div>
        
        <div className="w-full h-full min-h-[450px]">
           <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.597541604924!2d-43.42169802476596!3d-20.19230578125419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa357a6e159620b%3A0x6b4a72e29853c847!2sPraia%20da%20Canela%2C%20175%20-%20Barro%20Preto%2C%20Mariana%20-%20MG%2C%2035420-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-lg shadow-lg"
            title="Localização da Seven Bike House"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

// SVG Icons
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
);
const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z"/>
    </svg>
);


export default ContactTab;