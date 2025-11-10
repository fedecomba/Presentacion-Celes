import React from 'react';

interface StrategicFocusLinkProps {
  Icon: React.ElementType;
  title: string;
  color: 'cyan' | 'pink' | 'purple';
}

const colorStyles = {
    cyan: {
        text: 'text-cyan-400',
        border: 'border-cyan-400',
        shadow: 'hover:shadow-cyan-400/20',
    },
    pink: {
        text: 'text-pink-400',
        border: 'border-pink-400',
        shadow: 'hover:shadow-pink-400/20',
    },
    purple: {
        text: 'text-purple-400',
        border: 'border-purple-400',
        shadow: 'hover:shadow-purple-400/20',
    }
}

export const StrategicFocusLink: React.FC<StrategicFocusLinkProps> = ({ Icon, title, color }) => {
  const styles = colorStyles[color];

  return (
    <div className={`bg-[#112240] p-6 rounded-lg shadow-lg border-t-4 ${styles.border} flex flex-col items-center text-center justify-start h-full transform transition-all duration-300 hover:-translate-y-2 ${styles.shadow}`}>
      <div className={`w-12 h-12 mb-4 ${styles.text}`}>
        <Icon className="w-full h-full" />
      </div>
      <h2 className={`font-bold text-2xl text-white`}>
        {title}
      </h2>
    </div>
  );
};