
import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, description }) => (
  <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">{title}</h3>
    <p className="text-3xl font-bold text-sky-400 mt-1">{value}</p>
    {description && <p className="text-slate-500 text-sm mt-2">{description}</p>}
  </div>
);

export default StatCard;
