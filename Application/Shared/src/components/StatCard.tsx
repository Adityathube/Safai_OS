import React from 'react';

export interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  accent?: 'default' | 'gold' | 'emerald' | 'warning';
  icon?: React.ReactNode;
}

export function StatCard({
  label,
  value,
  subtitle,
  accent = 'default',
  icon,
}: StatCardProps) {
  const colorMap: Record<NonNullable<StatCardProps['accent']>, string> = {
    default: 'var(--text-primary)',
    gold: 'var(--accent-gold)',
    emerald: 'var(--accent-emerald-bright)',
    warning: 'var(--tone-warning)',
  };

  return (
    <div className="safai-stat-card">
      <div className="safai-stat-top">
        <span>{label}</span>
        {icon}
      </div>
      <div className="safai-stat-value" style={{ color: colorMap[accent] }}>
        {value}
      </div>
      {subtitle && <div className="safai-stat-sub">{subtitle}</div>}
    </div>
  );
}

