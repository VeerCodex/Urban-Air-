import React from 'react';

interface AQIBadgeProps {
  aqi: number;
  category: string;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
}

export const AQIBadge: React.FC<AQIBadgeProps> = ({
  aqi,
  category,
  size = 'md',
  showNumber = true,
}) => {
  let bg = '#F2F7F4';
  let text = '#1E7E34';
  let border = '#C2DFD0';

  if (aqi <= 50) {
    bg = '#F2F7F4';
    text = '#1E7E34';
    border = '#C2DFD0';
  } else if (aqi <= 100) {
    bg = '#FFFDF5';
    text = '#B58900';
    border = '#FFEBAA';
  } else if (aqi <= 150) {
    bg = '#FFF9F2';
    text = '#C86800';
    border = '#FFD8B2';
  } else if (aqi <= 200) {
    bg = '#FFF5F5';
    text = '#C92A2A';
    border = '#FFC9C9';
  } else if (aqi <= 300) {
    bg = '#FAF5FF';
    text = '#6A1B9A';
    border = '#E9D8FD';
  } else {
    bg = '#F5F0F5';
    text = '#4A154B';
    border = '#D6BCDF';
  }

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1 font-medium',
    lg: 'text-base px-4 py-1.5 font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${sizeClasses[size]} tracking-wide`}
      style={{ backgroundColor: bg, color: text, borderColor: border }}
    >
      <span
        className="w-2 h-2 rounded-full inline-block"
        style={{ backgroundColor: text }}
      />
      {showNumber && <span>AQI {aqi}</span>}
      <span className="opacity-90">{category}</span>
    </span>
  );
};

