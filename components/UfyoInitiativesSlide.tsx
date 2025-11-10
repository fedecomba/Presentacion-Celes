import React from 'react';
import { BarChartIcon, AiIcon, DocumentCheckIcon, GroupIcon, ArrowDownIcon } from './icons';

const ufyoInitiatives = [
  {
    title: 'Transparencia presupuestaria',
    Icon: BarChartIcon,
    description: 'Mostrar cómo se reparte el presupuesto de UFYO en el foro de talentos.',
  },
  {
    title: 'Priorización de IA',
    Icon: AiIcon,
    description: 'Asegurar que la inteligencia artificial cobre mayor protagonismo en las iniciativas de UFYO.',
  },
  {
    title: 'Revisión de iniciativas',
    Icon: DocumentCheckIcon,
    description: 'Dejar de hacer cosas por default y evaluar críticamente cada iniciativa.',
  },
  {
    title: 'Comité de UFYO',
    Icon: GroupIcon,
    description: 'Tener un comité de UFYO para mostrar avances y aprobaciones cruzadas.',
  },
];

const InitiativeBlock: React.FC<{
    Icon: React.ElementType;
    title: string;
    description: string;
}> = ({ Icon, title, description }) => {
    return (
        <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#8B3FFF] to-[#C783FF] flex items-center justify-center p-4 transition-transform duration-300 transform hover:scale-110 shadow-lg">
                <Icon className="w-12 h-12 text-white" />
            </div>
            <ArrowDownIcon className="w-8 h-8 text-gray-500 my-4" />
            <h3 className="font-bold text-xl text-white mb-2">{title}</h3>
            <p className="text-gray-400 text-base max-w-xs">{description}</p>
        </div>
    );
}

export const UfyoInitiativesSlide: React.FC = () => {
  return (
    <div className="mt-16 md:mt-24"> 
      <header className="text-center my-8 md:my-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          Iniciativas de <span className="text-cyan-400">UFYO</span>
        </h2>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start py-8">
        {ufyoInitiatives.map((initiative, index) => (
            <InitiativeBlock
                key={index}
                Icon={initiative.Icon}
                title={initiative.title}
                description={initiative.description}
            />
        ))}
      </section>
    </div>
  );
};