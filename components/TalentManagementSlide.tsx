import React from 'react';
import { LocationMarkerIcon, AirplaneIcon } from './icons';

const talentStrategies = [
  {
    title: 'Analizar la Fuerza Comercial',
    Icon: LocationMarkerIcon,
    description: 'Evaluar las necesidades de personal y las brechas (seniority y cantidad según plan comercial).',
    isCentral: false,
  },
  {
    title: 'Ejecutar Programa JP',
    Icon: AirplaneIcon,
    description: 'Asegurar la implementación del programa de desarrollo profesional, revisar el paso por BO.',
    isCentral: true,
  },
  {
    title: 'Establecer Semillero de Comerciales',
    Icon: LocationMarkerIcon,
    description: 'Crear un programa para desarrollar comerciales desde otras áreas (BO, Logística, ID/DC, mapear).',
    isCentral: false,
  },
  {
    title: 'Analizar Sustentabilidad',
    Icon: LocationMarkerIcon,
    description: 'Evaluar la rotación de personal y planificar reemplazos.',
    isCentral: false,
  },
];

const StrategyBlock: React.FC<{
    Icon: React.ElementType;
    title: string;
    description: string;
    isCentral: boolean;
}> = ({ Icon, title, description, isCentral }) => {
    const iconSize = isCentral ? 'w-16 h-16' : 'w-12 h-12';
    return (
        <div className="flex flex-col items-center text-center">
            <div className={`${iconSize} text-purple-400 mb-4 transition-transform duration-300 transform hover:scale-110`}>
                <Icon className="w-full h-full" />
            </div>
            <h3 className="font-bold text-xl text-white mb-2 h-12 flex items-center">{title}</h3>
            <p className="text-gray-400 text-base max-w-xs">{description}</p>
        </div>
    );
}

export const TalentManagementSlide: React.FC = () => {
  return (
    <div className="mt-16 md:mt-24"> 
      <header className="text-center my-8 md:my-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Estrategias de Gestión de Talentos para <span className="text-cyan-400">GRANOS</span>
        </h2>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start py-8">
        {talentStrategies.map((strategy, index) => (
            <StrategyBlock
                key={index}
                Icon={strategy.Icon}
                title={strategy.title}
                description={strategy.description}
                isCentral={strategy.isCentral}
            />
        ))}
      </section>
    </div>
  );
};