export const INCIDENT_STATUSES = [
  'DRAFT',
  'SUBMITTED',
  'ADMIN_REVIEW',
  'ASSIGNED',
  'CLEANUP_IN_PROGRESS',
  'AWAITING_CITIZEN_VERIFICATION',
  'AWAITING_ADMIN_REVIEW',
  'RESOLUTION_REQUIRED',
  'CLOSED',
] as const;

export type IncidentStatus = (typeof INCIDENT_STATUSES)[number];

export const WASTE_CLASSES = [
  'plastic_bottle',
  'plastic_wrapper_bag',
  'paper_cardboard',
  'glass_bottle_container',
  'metal_can',
] as const;

export type WasteClass = (typeof WASTE_CLASSES)[number];

export type UserRole = 'CITIZEN' | 'DRIVER' | 'VIEWER' | 'ADMIN' | 'SUPERADMIN';

export interface DetectionBox {
  xmin: number;
  ymin: number;
  xmax: number;
  ymax: number;
}

export interface DetectionItem {
  class_id: number;
  class_name: WasteClass;
  confidence: number;
  box: DetectionBox;
}

export interface DetectionResponse {
  status: string;
  num_detections: number;
  inference_time_ms: number;
  detections: DetectionItem[];
}

export interface CleanupEvidence {
  id: string;
  incident_id: string;
  assignment_id: string;
  performer_id: string;
  statement: string;
  media_url: string;
  submitted_at: string;
}

export interface DriverAssignment {
  id: string;
  incident_id: string;
  driver_id: string;
  driver_name: string;
  status: 'ASSIGNED' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED';
  assigned_at: string;
  accepted_at?: string;
}

export interface DuplicateAssessment {
  id: string;
  incident_id: string;
  candidate_incident_id: string;
  similarity_score: number;
  distance_meters: number;
  status: 'PENDING_REVIEW' | 'CONFIRMED_SEPARATE' | 'FLAGGED_DUPLICATE';
  assessed_at: string;
}

export interface IncidentRecord {
  id: string;
  reporter_id: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  location_label: string;
  status: IncidentStatus;
  created_at: string;
  updated_at: string;
  before_media_url?: string;
  ai_analysis?: DetectionResponse;
  active_assignment?: DriverAssignment;
  cleanup_evidence?: CleanupEvidence;
  duplicate_assessments?: DuplicateAssessment[];
  rejection_reason?: string;
}

export interface SafaiCoinTransaction {
  id: string;
  incident_id: string;
  amount: number;
  direction: 'CREDIT';
  reason: string;
  created_at: string;
}

export interface SafaiCoinAccount {
  account_id: string;
  user_id: string;
  balance: number;
  updated_at: string;
  transactions: SafaiCoinTransaction[];
}

export interface AuditLogEntry {
  id: string;
  actor_id: string;
  actor_role: UserRole;
  action: string;
  entity_type: string;
  entity_id: string;
  before_status?: string;
  after_status?: string;
  created_at: string;
}

export const WASTE_CLASS_LABELS: Record<WasteClass, string> = {
  plastic_bottle: 'Plastic Bottle',
  plastic_wrapper_bag: 'Plastic Wrapper / Bag',
  paper_cardboard: 'Paper / Cardboard',
  glass_bottle_container: 'Glass Bottle / Container',
  metal_can: 'Metal Can',
};

export function formatWasteClass(value: WasteClass): string {
  return WASTE_CLASS_LABELS[value] ?? value;
}

export interface StatusMetadata {
  label: string;
  tone: 'neutral' | 'info' | 'warning' | 'success' | 'danger';
}

const STATUS_META: Record<IncidentStatus, StatusMetadata> = {
  DRAFT: { label: 'Draft', tone: 'neutral' },
  SUBMITTED: { label: 'Submitted', tone: 'info' },
  ADMIN_REVIEW: { label: 'Admin Review', tone: 'warning' },
  ASSIGNED: { label: 'Assigned', tone: 'info' },
  CLEANUP_IN_PROGRESS: { label: 'Cleanup In Progress', tone: 'warning' },
  AWAITING_CITIZEN_VERIFICATION: { label: 'Awaiting Citizen Verification', tone: 'warning' },
  AWAITING_ADMIN_REVIEW: { label: 'Awaiting Admin Review', tone: 'danger' },
  RESOLUTION_REQUIRED: { label: 'Resolution Required', tone: 'danger' },
  CLOSED: { label: 'Closed', tone: 'success' },
};

export function getStatusMeta(status: IncidentStatus): StatusMetadata {
  return STATUS_META[status];
}

/**
 * Enforce approved verification policy on UI controls (server re-checks this authoritatively):
 * A cleanup performer may never verify their own cleanup.
 */
export function canCitizenVerify(
  incident: IncidentRecord,
  currentUserId: string
): boolean {
  if (incident.status !== 'AWAITING_CITIZEN_VERIFICATION') {
    return false;
  }
  if (incident.reporter_id !== currentUserId) {
    return false;
  }
  if (incident.cleanup_evidence?.performer_id === currentUserId) {
    return false;
  }
  return true;
}

export function formatIstTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

