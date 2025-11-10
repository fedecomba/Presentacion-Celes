
import React from 'react';
import { StrategicFocusLink } from './components/StrategicFocusLink';
import { TalentManagementSlide } from './components/TalentManagementSlide';
import { FyocapitalTalentSlide } from './components/FyocapitalTalentSlide';
import { IndirectosEfficiencySlide } from './components/IndirectosEfficiencySlide';
import { UfyoInitiativesSlide } from './components/UfyoInitiativesSlide';
import { AiStrategySlide } from './components/AiStrategySlide';
import { 
  GrainsIcon, 
  CapitalIcon, 
  IndirectosIcon, 
  UfyoIcon, 
  AiIcon, 
  CompensationIcon 
} from './components/icons';

const strategicFocuses: {
  id: number;
  title: string;
  Icon: React.ElementType;
  color: 'cyan' | 'pink' | 'purple';
}[] = [
  { 
    id: 1, 
    title: 'Negocio de Granos', 
    Icon: GrainsIcon, 
    color: 'cyan'
  },
  { 
    id: 2, 
    title: 'FYOCAPITAL', 
    Icon: CapitalIcon, 
    color: 'pink'
  },
  { 
    id: 3, 
    title: 'Indirectos', 
    Icon: IndirectosIcon, 
    color: 'purple'
  },
  { 
    id: 4, 
    title: 'UFYO', 
    Icon: UfyoIcon, 
    color: 'cyan'
  },
  { 
    id: 5, 
    title: 'Inteligencia Artificial', 
    Icon: AiIcon, 
    color: 'pink'
  },
  { 
    id: 6, 
    title: 'Compensaciones', 
    Icon: CompensationIcon, 
    color: 'purple'
  },
];

const App: React.FC = () => {
  return (
    <main className="bg-[#0a192f] min-h-screen p-4 sm:p-8 font-sans text-gray-300">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex justify-end w-full mb-4">
          <span className="font-bold text-3xl text-white">fyo</span>
        </div>
        
        {/* Slide 1 */}
        <div>
            <header className="text-center my-8 md:my-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                <span className="text-cyan-400">Focos Estratégicos</span> – 2025/26
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-4xl mx-auto">
                Consolidar un modelo de gestión integral y eficiente de espacios, recursos y proveedores, apalancado en datos e inteligencia artificial, que potencie la experiencia del colaborador y la sostenibilidad operativa. Para alcanzar nuestra visión, nos enfocaremos en estas áreas estratégicas clave.
            </p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {strategicFocuses.map((focus) => (
                    <StrategicFocusLink
                    key={focus.id}
                    Icon={focus.Icon}
                    title={focus.title}
                    color={focus.color}
                    />
                ))}
            </section>
        </div>

        {/* Slide 2 */}
        <TalentManagementSlide />

        {/* Slide 3 */}
        <FyocapitalTalentSlide />

        {/* Slide 4 */}
        <IndirectosEfficiencySlide />

        {/* Slide 5 */}
        <UfyoInitiativesSlide />

        {/* Slide 6 */}
        <AiStrategySlide />
        
      </div>
    </main>
  );
};

export default App;