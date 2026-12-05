import {
  AuditLogEntry,
  DetectionResponse,
  IncidentRecord,
  SafaiCoinAccount,
  UserRole,
} from './contracts';

export interface ApiClientConfig {
  baseUrl: string;
  getToken: () => string | null;
}

export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function createIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export class SafaiApiClient {
  private readonly baseUrl: string;
  private readonly getToken: () => string | null;

  constructor(config: ApiClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.getToken = config.getToken;
  }

  private async request<T>(
    path: string,
    options: RequestInit & { idempotent?: boolean } = {}
  ): Promise<T> {
    const headers = new Headers(options.headers);
    const token = this.getToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    if (options.idempotent) {
      headers.set('Idempotency-Key', createIdempotencyKey());
    }
    if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      let detail = `Request failed with status ${response.status}`;
      try {
        const errBody = (await response.json()) as { detail?: string };
        if (errBody?.detail) {
          detail = errBody.detail;
        }
      } catch {
        // Fallback to HTTP status message when error body is non-JSON.
      }
      throw new ApiError(response.status, detail);
    }

    return (await response.json()) as T;
  }

  getHealth(): Promise<{ status: string; version: string }> {
    return this.request('/health');
  }

  listIncidents(): Promise<IncidentRecord[]> {
    return this.request('/incidents');
  }

  getIncident(id: string): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(id)}`);
  }

  createDraft(payload: {
    title: string;
    description: string;
    latitude: number;
    longitude: number;
    location_label: string;
  }): Promise<IncidentRecord> {
    return this.request('/incidents/drafts', {
      method: 'POST',
      body: JSON.stringify(payload),
      idempotent: true,
    });
  }

  analyzeDraft(draftId: string, file: File): Promise<DetectionResponse> {
    const formData = new FormData();
    formData.append('draft_id', draftId);
    formData.append('file', file);
    return this.request('/incidents/drafts/analyze', {
      method: 'POST',
      body: formData,
    });
  }

  submitIncident(id: string): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(id)}/submit`, {
      method: 'POST',
      idempotent: true,
    });
  }

  assignDriver(incidentId: string, driverId: string): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(incidentId)}/assign`, {
      method: 'POST',
      body: JSON.stringify({ driver_id: driverId }),
      idempotent: true,
    });
  }

  acceptAssignment(incidentId: string): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(incidentId)}/assignment/accept`, {
      method: 'POST',
      idempotent: true,
    });
  }

  startCleanup(incidentId: string): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(incidentId)}/assignment/start`, {
      method: 'POST',
      idempotent: true,
    });
  }

  submitCleanupEvidence(
    incidentId: string,
    payload: { statement: string; media_url: string }
  ): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(incidentId)}/evidence`, {
      method: 'POST',
      body: JSON.stringify(payload),
      idempotent: true,
    });
  }

  citizenVerify(
    incidentId: string,
    decision: 'APPROVE' | 'DENY',
    comment?: string
  ): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(incidentId)}/verify`, {
      method: 'POST',
      body: JSON.stringify({ decision, comment }),
      idempotent: true,
    });
  }

  adminVerify(
    incidentId: string,
    decision: 'APPROVE' | 'REJECT',
    reason?: string
  ): Promise<IncidentRecord> {
    return this.request(`/incidents/${encodeURIComponent(incidentId)}/admin-verify`, {
      method: 'POST',
      body: JSON.stringify({ decision, reason }),
      idempotent: true,
    });
  }

  getMyLedger(): Promise<SafaiCoinAccount> {
    return this.request('/ledger/me');
  }

  getAuditLogs(): Promise<AuditLogEntry[]> {
    return this.request('/audit-logs');
  }

  getCurrentActor(): Promise<{ user_id: string; role: UserRole; display_name: string }> {
    return this.request('/auth/me');
  }
}

