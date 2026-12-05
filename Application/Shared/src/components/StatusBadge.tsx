import React from 'react';
import { getStatusMeta, IncidentStatus } from '../contracts';

export function StatusBadge({ status }: { status: IncidentStatus }) {
  const meta = getStatusMeta(status);
  return (
    <span className={`safai-badge safai-badge--${meta.tone}`}>
      <span className="safai-badge-dot" aria-hidden="true" />
      {meta.label}
    </span>
  );
}
