import React from 'react';
import { LocationMarkerIcon, AirplaneIcon } from './icons';

const fyocapitalStrategies = [
  {
    title: 'Analizar la Estructura',
    Icon: LocationMarkerIcon,
    description: 'Evaluar la estructura organizativa actual.',
    isCentral: false,
  },
  {
    title: 'Definir la Propuesta de Valor',
    Icon: AirplaneIcon,
    description: 'Establecer una propuesta de valor clara para FYOCAPITAL.',
    isCentral: true,
  },
  {
    title: 'Revisar el Benchmark Existente',
    Icon: LocationMarkerIcon,
    description: 'Examinar el benchmark realizado por Guido.',
    isCentral: false,
  },
  {
    title: 'Desarrollar el Benchmark de Talentos',
    Icon: LocationMarkerIcon,
    description: 'Crear un benchmark específico para el equipo de Talentos.',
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

export const FyocapitalTalentSlide: React.FC = () => {
  return (
    <div className="mt-16 md:mt-24"> 
      <header className="text-center my-8 md:my-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Estrategia de Gestión de Talentos para <span className="text-pink-400">FYOCAPITAL</span>
        </h2>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start py-8">
        {fyocapitalStrategies.map((strategy, index) => (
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