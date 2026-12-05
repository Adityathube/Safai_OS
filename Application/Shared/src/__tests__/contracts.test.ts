import { describe, expect, it } from 'vitest';
import {
  canCitizenVerify,
  formatWasteClass,
  getStatusMeta,
} from '../contracts';
import {
  DEMO_CITIZEN_ID,
  DEMO_DRIVER_ID,
  INITIAL_DEMO_INCIDENTS,
} from '../demoData';

describe('Shared SafaiOS contracts', () => {
  it('formats all five fixed YOLO11s waste classes', () => {
    expect(formatWasteClass('plastic_bottle')).toBe('Plastic Bottle');
    expect(formatWasteClass('plastic_wrapper_bag')).toBe('Plastic Wrapper / Bag');
    expect(formatWasteClass('paper_cardboard')).toBe('Paper / Cardboard');
    expect(formatWasteClass('glass_bottle_container')).toBe('Glass Bottle / Container');
    expect(formatWasteClass('metal_can')).toBe('Metal Can');
  });

  it('enforces self-verification denial for cleanup performers', () => {
    const incident = INITIAL_DEMO_INCIDENTS[0];
    expect(canCitizenVerify(incident, DEMO_CITIZEN_ID)).toBe(true);
    expect(canCitizenVerify(incident, DEMO_DRIVER_ID)).toBe(false);

    const selfCleaned = {
      ...incident,
      cleanup_evidence: {
        ...incident.cleanup_evidence!,
        performer_id: DEMO_CITIZEN_ID,
      },
    };
    expect(canCitizenVerify(selfCleaned, DEMO_CITIZEN_ID)).toBe(false);
  });

  it('returns status metadata for RESOLUTION_REQUIRED', () => {
    expect(getStatusMeta('RESOLUTION_REQUIRED')).toEqual({
      label: 'Resolution Required',
      tone: 'danger',
    });
  });
});
