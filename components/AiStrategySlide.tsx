import React from 'react';
import { GearIcon } from './icons';

const aiStrategies = [
  { text: 'Incorporar Habilidades de IA en la Selección', position: 'top', color: 'text-cyan-400' },
  { text: 'Aumentar los Embajadores de IA', position: 'bottom', color: 'text-pink-400' },
  { text: 'Identificar Procesos Clave para la Automatización', position: 'top', color: 'text-purple-400' },
  { text: 'Capacitar a los Colaboradores en Implementación de IA', position: 'bottom', color: 'text-cyan-400' },
  { text: 'Organizar Hackatones de IA', position: 'top', color: 'text-pink-400' },
  { text: 'Liderar la Transformación Cultural', position: 'bottom', color: 'text-purple-400' },
];

const StrategyGear: React.FC<{ text: string; position: 'top' | 'bottom'; color: string; index: number }> = ({ text, position, color, index }) => {
  const isTop = position === 'top';
  
  return (
    <div className="relative flex flex-col items-center w-full px-2">
      {isTop && (
        <div className="flex flex-col items-center mb-4 text-center absolute bottom-full">
            <p className="font-semibold text-white text-base max-w-[150px]">{text}</p>
            <div className="w-px h-6 bg-gray-600 mt-2" />
        </div>
      )}
      
      <div className={`w-20 h-20 md:w-24 md:h-24 transition-transform duration-500 ease-in-out transform hover:rotate-180 ${color}`} style={{ marginLeft: index > 0 ? '-2rem' : '0' }}>
        <GearIcon className="w-full h-full" />
      </div>

      {!isTop && (
        <div className="flex flex-col items-center mt-4 text-center absolute top-full">
            <div className="w-px h-6 bg-gray-600 mb-2" />
            <p className="font-semibold text-white text-base max-w-[150px]">{text}</p>
        </div>
      )}
    </div>
  );
};


export const AiStrategySlide: React.FC = () => {
  return (
    <div className="mt-16 md:mt-24 pb-12"> 
      <header className="text-center my-8 md:my-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Estrategia de <span className="text-pink-400">Inteligencia Artificial</span>
        </h2>
      </header>
      <section className="relative flex justify-center items-center py-24 md:py-32">
        <div className="flex items-center">
            {aiStrategies.map((strategy, index) => (
                <StrategyGear
                    key={index}
                    text={strategy.text}
                    position={strategy.position}
                    color={strategy.color}
                    index={index}
                />
            ))}
        </div>
      </section>
    </div>
  );
};