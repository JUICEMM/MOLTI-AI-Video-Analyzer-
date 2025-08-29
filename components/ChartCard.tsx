
import React from 'react';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children, className = '' }) => (
  <div className={`bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 ${className}`}>
    <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
    {children}
  </div>
);

export default ChartCard;
