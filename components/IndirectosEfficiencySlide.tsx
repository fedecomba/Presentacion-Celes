import React from 'react';
import { KeychainEfficiencyIcon, StarsIcon, BarChartIcon } from './icons';

const strategies = [
  {
    title: 'Discusión de Calidad de Servicio',
    Icon: StarsIcon,
    description: 'Determinar áreas para ajustes de calidad de servicio y fomentar la colaboración entre áreas.',
  },
  {
    title: 'Cultura LEAN',
    Icon: BarChartIcon,
    description: 'Implementar una cultura de mejora continua a través de revisiones de procesos y eficiencia.',
  },
];

const StrategyBlock: React.FC<{
    Icon: React.ElementType;
    title: string;
    description: string;
}> = ({ Icon, title, description }) => {
    return (
        <div className="flex items-start space-x-4 transition-all duration-300 transform hover:bg-[#112240] hover:scale-105 p-4 rounded-lg">
            <div className="w-10 h-10 text-purple-400 flex-shrink-0 mt-1">
                <Icon className="w-full h-full" />
            </div>
            <div>
                <h3 className="font-bold text-xl text-white mb-1">{title}</h3>
                <p className="text-gray-400 text-base">{description}</p>
            </div>
        </div>
    );
}

export const IndirectosEfficiencySlide: React.FC = () => {
  return (
    <div className="mt-16 md:mt-24"> 
      <header className="text-center my-8 md:my-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Estrategias de Eficiencia Organizacional – <span className="text-purple-400">INDIRECTOS</span>
        </h2>
      </header>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center py-8">
        <div className="md:col-span-1 flex justify-center items-center transition-transform duration-300 transform hover:rotate-6">
            <KeychainEfficiencyIcon className="w-48 h-48 lg:w-56 lg:h-56 text-gray-500" />
        </div>
        <div className="md:col-span-2 space-y-8">
            {strategies.map((strategy, index) => (
                <StrategyBlock
                    key={index}
                    Icon={strategy.Icon}
                    title={strategy.title}
                    description={strategy.description}
                />
            ))}
        </div>
      </section>
    </div>
  );
};