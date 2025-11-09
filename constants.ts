
import { Bike, WorkshopService } from './types';

export const BIKES_DATA: Bike[] = [
  {
    id: 1,
    brand: 'Caloi',
    model: 'Explorer Sport 2024',
    price: 2499.90,
    description: 'A bicicleta ideal para quem busca aventuras em trilhas leves e passeios urbanos com conforto e segurança. Seu quadro de alumínio garante leveza e durabilidade.',
    specs: [
      { label: 'Quadro', value: 'Alumínio 6061' },
      { label: 'Suspensão', value: 'Caloi com 100mm de curso' },
      { label: 'Câmbio', value: 'Shimano Tourney 21v' },
      { label: 'Freios', value: 'Disco Mecânico Logan' },
    ],
    images: [
      'https://picsum.photos/seed/bike1/800/600',
      'https://picsum.photos/seed/bike1a/800/600',
      'https://picsum.photos/seed/bike1b/800/600',
    ],
  },
  {
    id: 2,
    brand: 'Specialized',
    model: 'Rockhopper Comp',
    price: 6990.00,
    description: 'Uma lenda do hardtail, a Rockhopper Comp é a parceira perfeita para explorar novos terrenos. Com geometria moderna e componentes de alta performance, ela está pronta para qualquer desafio.',
    specs: [
      { label: 'Quadro', value: 'Alumínio Premium A1' },
      { label: 'Suspensão', value: 'SR Suntour XCM 29 com trava' },
      { label: 'Câmbio', value: 'microSHIFT Advent 9v' },
      { label: 'Freios', value: 'Disco Hidráulico SRAM Level' },
    ],
    images: [
      'https://picsum.photos/seed/bike2/800/600',
      'https://picsum.photos/seed/bike2a/800/600',
      'https://picsum.photos/seed/bike2b/800/600',
    ],
  },
  {
    id: 3,
    brand: 'Trek',
    model: 'Marlin 5',
    price: 4399.00,
    description: 'Perfeita para o dia a dia e para as trilhas de final de semana. A Marlin 5 é uma bicicleta versátil, confiável e com um visual incrível.',
    specs: [
      { label: 'Quadro', value: 'Alumínio Alpha Silver' },
      { label: 'Suspensão', value: 'SR Suntour XCE 28, 100mm' },
      { label: 'Câmbio', value: 'Shimano Altus 16v' },
      { label: 'Freios', value: 'Disco Hidráulico Tektro' },
    ],
    images: [
      'https://picsum.photos/seed/bike3/800/600',
      'https://picsum.photos/seed/bike3a/800/600',
      'https://picsum.photos/seed/bike3b/800/600',
    ],
  },
  {
    id: 4,
    brand: 'Sense',
    model: 'Impact Pro',
    price: 5290.00,
    description: 'Desenvolvida para ciclistas que buscam performance e agilidade. A Impact Pro vem equipada com componentes de alta qualidade para encarar as trilhas mais exigentes.',
    specs: [
      { label: 'Quadro', value: 'Alumínio Hidroformado 6061' },
      { label: 'Suspensão', value: 'RockShox Judy TK R a ar' },
      { label: 'Câmbio', value: 'Shimano Deore 10v' },
      { label: 'Freios', value: 'Disco Hidráulico Shimano MT200' },
    ],
    images: [
      'https://picsum.photos/seed/bike4/800/600',
      'https://picsum.photos/seed/bike4a/800/600',
      'https://picsum.photos/seed/bike4b/800/600',
    ],
  },
];

export const WORKSHOP_SERVICES: WorkshopService[] = [
    { id: 1, name: 'Revisão Simples', description: 'Limpeza, lubrificação e regulagem de freios e câmbios.', price: 80.00 },
    { id: 2, name: 'Revisão Geral', description: 'Desmontagem completa, limpeza de todos os componentes, lubrificação e montagem.', price: 250.00 },
    { id: 3, name: 'Troca de Pneu/Câmara', description: 'Instalação de novo pneu ou câmara de ar.', price: 20.00 },
    { id: 4, name: 'Alinhamento de Roda', description: 'Ajuste de raios para deixar a roda perfeitamente alinhada.', price: 40.00 },
    { id: 5, name: 'Sangria de Freio Hidráulico', description: 'Troca do fluído de freio e retirada de bolhas de ar do sistema.', price: 70.00 },
    { id: 6, name: 'Montagem de Bicicleta', description: 'Montagem completa de bicicletas compradas na caixa.', price: 150.00 },
    { id: 7, name: 'Instalação de Acessórios', description: 'Instalação de bagageiros, para-lamas, ciclocomputadores, etc.', price: 30.00 },
    { id: 8, name: 'Revisão de Suspensão', description: 'Revisão básica ou completa de suspensões dianteiras e traseiras.', price: 180.00 },
];
