import React from 'react';
import { IncidentStatus } from '../contracts';

const STEPS: { key: IncidentStatus; label: string }[] = [
  { key: 'DRAFT', label: 'Draft' },
  { key: 'SUBMITTED', label: 'Submitted' },
  { key: 'ADMIN_REVIEW', label: 'Admin Review' },
  { key: 'ASSIGNED', label: 'Assigned' },
  { key: 'CLEANUP_IN_PROGRESS', label: 'Cleanup' },
  { key: 'AWAITING_CITIZEN_VERIFICATION', label: 'Verification' },
  { key: 'CLOSED', label: 'Closed' },
];

export function LifecycleStepper({ status }: { status: IncidentStatus }) {
  const isEscalated =
    status === 'AWAITING_ADMIN_REVIEW' || status === 'RESOLUTION_REQUIRED';
  const activeIdx = isEscalated
    ? 5
    : Math.max(
        0,
        STEPS.findIndex((s) => s.key === status)
      );

  return (
    <div className="safai-stepper" aria-label={`Incident lifecycle: ${status}`}>
      {STEPS.map((step, idx) => {
        let cls = 'safai-step';
        if (isEscalated && idx === 5) {
          cls += ' alert';
        } else if (idx < activeIdx || (status === 'CLOSED' && idx === 6)) {
          cls += ' done';
        } else if (idx === activeIdx) {
          cls += ' current';
        }
        const label =
          isEscalated && idx === 5
            ? status === 'AWAITING_ADMIN_REVIEW'
              ? 'Admin Verify'
              : 'Rework Req.'
            : step.label;
        return (
          <div key={step.key} className={cls}>
            {label}
          </div>
        );
      })}
    </div>
  );
}

