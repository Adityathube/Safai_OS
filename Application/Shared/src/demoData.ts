import { IncidentRecord, SafaiCoinAccount, AuditLogEntry } from './contracts';

export const DEMO_CITIZEN_ID = 'cit-0001-a1b2-c3d4';
export const DEMO_DRIVER_ID = 'drv-0002-e5f6-a7b8';
export const DEMO_ADMIN_ID = 'adm-0003-c9d0-e1f2';

export const INITIAL_DEMO_INCIDENTS: IncidentRecord[] = [
  {
    id: 'inc-101',
    reporter_id: DEMO_CITIZEN_ID,
    title: 'Plastic bottles & wrappers piled near Dadar Market Gate',
    description: 'Accumulated roadside litter blocking stormwater drain grating.',
    latitude: 19.0176,
    longitude: 72.8432,
    location_label: 'Dadar West, Mumbai',
    status: 'AWAITING_CITIZEN_VERIFICATION',
    created_at: '2026-12-02T09:15:00Z',
    updated_at: '2026-12-03T11:30:00Z',
    ai_analysis: {
      status: 'success',
      num_detections: 3,
      inference_time_ms: 13.48,
      detections: [
        {
          class_id: 0,
          class_name: 'plastic_bottle',
          confidence: 0.94,
          box: { xmin: 0.12, ymin: 0.24, xmax: 0.34, ymax: 0.61 },
        },
        {
          class_id: 1,
          class_name: 'plastic_wrapper_bag',
          confidence: 0.89,
          box: { xmin: 0.41, ymin: 0.3, xmax: 0.68, ymax: 0.72 },
        },
        {
          class_id: 4,
          class_name: 'metal_can',
          confidence: 0.82,
          box: { xmin: 0.71, ymin: 0.55, xmax: 0.85, ymax: 0.78 },
        },
      ],
    },
    active_assignment: {
      id: 'asg-201',
      incident_id: 'inc-101',
      driver_id: DEMO_DRIVER_ID,
      driver_name: 'Ramesh Kumar (Unit MH-01)',
      status: 'COMPLETED',
      assigned_at: '2026-12-02T10:00:00Z',
      accepted_at: '2026-12-02T10:12:00Z',
    },
    cleanup_evidence: {
      id: 'evd-301',
      incident_id: 'inc-101',
      assignment_id: 'asg-201',
      performer_id: DEMO_DRIVER_ID,
      statement: 'Cleared all plastic bottles, wrappers, and cans; swept drain inlet.',
      media_url: 'signed://cleanup-evidence/inc-101-after.jpg',
      submitted_at: '2026-12-03T11:30:00Z',
    },
  },
  {
    id: 'inc-102',
    reporter_id: DEMO_CITIZEN_ID,
    title: 'Overflowing cardboard & glass containers behind Metro Exit 2',
    description: 'Broken glass bottles and wet cardboard stacked on pedestrian footpath.',
    latitude: 19.076,
    longitude: 72.8777,
    location_label: 'Kurla Metro Exit 2, Mumbai',
    status: 'ASSIGNED',
    created_at: '2026-12-03T07:20:00Z',
    updated_at: '2026-12-03T08:05:00Z',
    ai_analysis: {
      status: 'success',
      num_detections: 2,
      inference_time_ms: 14.12,
      detections: [
        {
          class_id: 2,
          class_name: 'paper_cardboard',
          confidence: 0.91,
          box: { xmin: 0.15, ymin: 0.2, xmax: 0.55, ymax: 0.75 },
        },
        {
          class_id: 3,
          class_name: 'glass_bottle_container',
          confidence: 0.87,
          box: { xmin: 0.58, ymin: 0.45, xmax: 0.79, ymax: 0.81 },
        },
      ],
    },
    active_assignment: {
      id: 'asg-202',
      incident_id: 'inc-102',
      driver_id: DEMO_DRIVER_ID,
      driver_name: 'Ramesh Kumar (Unit MH-01)',
      status: 'ASSIGNED',
      assigned_at: '2026-12-03T08:05:00Z',
    },
  },
  {
    id: 'inc-103',
    reporter_id: 'cit-9999-other',
    title: 'Mixed plastic litter outside Primary School Gate',
    description: 'High pedestrian traffic area with scattered wrappers and bottles.',
    latitude: 19.1136,
    longitude: 72.8697,
    location_label: 'Andheri East, Mumbai',
    status: 'ADMIN_REVIEW',
    created_at: '2026-12-03T09:45:00Z',
    updated_at: '2026-12-03T09:46:00Z',
    ai_analysis: {
      status: 'success',
      num_detections: 2,
      inference_time_ms: 12.95,
      detections: [
        {
          class_id: 0,
          class_name: 'plastic_bottle',
          confidence: 0.96,
          box: { xmin: 0.22, ymin: 0.35, xmax: 0.4, ymax: 0.65 },
        },
        {
          class_id: 1,
          class_name: 'plastic_wrapper_bag',
          confidence: 0.88,
          box: { xmin: 0.48, ymin: 0.42, xmax: 0.72, ymax: 0.68 },
        },
      ],
    },
    duplicate_assessments: [
      {
        id: 'dup-401',
        incident_id: 'inc-103',
        candidate_incident_id: 'inc-099',
        similarity_score: 0.64,
        distance_meters: 42,
        status: 'PENDING_REVIEW',
        assessed_at: '2026-12-03T09:46:00Z',
      },
    ],
  },
];

export const INITIAL_DEMO_LEDGER: SafaiCoinAccount = {
  account_id: 'acct-501',
  user_id: DEMO_CITIZEN_ID,
  balance: 75,
  updated_at: '2026-12-01T14:20:00Z',
  transactions: [
    {
      id: 'tx-901',
      incident_id: 'inc-088',
      amount: 50,
      direction: 'CREDIT',
      reason: 'Verified cleanup closure (inc-088)',
      created_at: '2026-12-01T14:20:00Z',
    },
    {
      id: 'tx-900',
      incident_id: 'inc-074',
      amount: 25,
      direction: 'CREDIT',
      reason: 'Verified cleanup closure (inc-074)',
      created_at: '2026-11-29T16:05:00Z',
    },
  ],
};

export const INITIAL_DEMO_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud-701',
    actor_id: DEMO_DRIVER_ID,
    actor_role: 'DRIVER',
    action: 'SUBMIT_CLEANUP_EVIDENCE',
    entity_type: 'incident',
    entity_id: 'inc-101',
    before_status: 'CLEANUP_IN_PROGRESS',
    after_status: 'AWAITING_CITIZEN_VERIFICATION',
    created_at: '2026-12-03T11:30:00Z',
  },
  {
    id: 'aud-700',
    actor_id: DEMO_ADMIN_ID,
    actor_role: 'ADMIN',
    action: 'ASSIGN_DRIVER',
    entity_type: 'incident',
    entity_id: 'inc-102',
    before_status: 'ADMIN_REVIEW',
    after_status: 'ASSIGNED',
    created_at: '2026-12-03T08:05:00Z',
  },
];

