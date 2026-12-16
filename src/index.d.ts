// TypeScript declarations for call2me-sdk.
// These are hand-written and intentionally loose (most payloads are
// pass-through to the REST API) to keep the surface flexible while
// still giving editor autocomplete on the resource names.

declare module "call2me-sdk" {
  export type Severity = "critical" | "error" | "warning" | "info" | "debug";

  export interface EventOptions {
    source?: string;
    severity?: Severity;
    meta?: Record<string, unknown>;
    tenant?: string;
    sessionId?: string;
    fingerprint?: string;
  }

  export interface EventQuery {
    severity?: Severity;
    type?: string;
    fingerprint?: string;
    hours?: number;
    limit?: number;
  }

  /** Body of `calls.create` — places a REAL outbound call (dialled and charged). */
  export interface CallCreateParams {
    agent_id: string;
    to_number: string;
    from_number?: string;
    /** Why the call is placed; reaches the agent as `call_purpose`. */
    topic?: string;
    metadata?: Record<string, unknown>;
    /**
     * Per-call values for `{{key}}` placeholders in the agent's prompt,
     * opening and closing lines. ≤50 keys, key `^[A-Za-z_][A-Za-z0-9_]{0,63}$`,
     * value ≤1000 chars, total ≤32 KB.
     */
    dynamic_variables?: Record<string, string>;
    /**
     * Opening line for this call (≤500 chars). On outbound calls the agent's
     * static opening is not used, so this is the way to set it.
     */
    begin_message?: string;
    [key: string]: unknown;
  }

  export class Call2Me {
    constructor(apiKey: string, baseUrl?: string);
    agents: {
      list(limit?: number, offset?: number): Promise<any>;
      get(id: string): Promise<any>;
      create(data: Record<string, unknown>): Promise<any>;
      update(id: string, data: Record<string, unknown>): Promise<any>;
      delete(id: string): Promise<any>;
      duplicate(id: string): Promise<any>;
      stats(id: string, days?: number): Promise<any>;
      globalStats(): Promise<any>;
    };
    calls: {
      list(limit?: number, offset?: number, agentId?: string | null): Promise<any>;
      get(id: string): Promise<any>;
      create(data: CallCreateParams): Promise<any>;
      end(id: string): Promise<any>;
      recording(id: string): Promise<any>;
    };
    knowledgeBases: any;
    wallet: {
      balance(): Promise<any>;
      transactions(limit?: number, offset?: number): Promise<any>;
      analytics(days?: number): Promise<any>;
      pricing(): Promise<any>;
    };
    campaigns: any;
    schedules: any;
    phoneNumbers: any;
    sipTrunks: any;
    apiKeys: {
      list(): Promise<any>;
      create(data: Record<string, unknown>): Promise<any>;
      revoke(id: string): Promise<any>;
      delete(id: string): Promise<any>;
      usage(id: string): Promise<any>;
    };
    users: any;
    widgets: any;
    voices: any;
    chats: any;
    payments: any;
    interpreters: {
      list(limit?: number, offset?: number): Promise<any>;
      get(id: string): Promise<any>;
      create(data: Record<string, unknown>): Promise<any>;
      update(id: string, data: Record<string, unknown>): Promise<any>;
      delete(id: string): Promise<any>;
      calls(limit?: number, offset?: number): Promise<any>;
      call(id: string, targetNumber: string, initiatorNumber?: string): Promise<any>;
      enableWeb(id: string, enabled?: boolean, requiresPasscode?: boolean): Promise<any>;
      endWeb(id: string): Promise<any>;
      webStatus(id: string): Promise<any>;
      createPasscode(id: string): Promise<any>;
    };
    numbers: {
      allowedCountries(): Promise<any>;
      search(params: Record<string, unknown>): Promise<any>;
      purchase(data: Record<string, unknown>): Promise<any>;
      /** @deprecated Always 402 add_funds_first. Add funds, then use purchase(). */
      checkout(data: Record<string, unknown>): Promise<any>;
      release(number: string): Promise<any>;
    };
    sms: {
      send(to: string, text: string, from?: string): Promise<any>;
      list(params?: Record<string, unknown>): Promise<any>;
    };
    extension: any;
    events: {
      report(type: string, message: string, options?: EventOptions): Promise<any>;
      query(q?: EventQuery): Promise<any>;
    };
    voiceSessions: {
      create(agentId: string, context?: Record<string, unknown> | null, opts?: { external_user_id?: string; metadata?: Record<string, unknown>; max_duration_sec?: number }): Promise<any>;
      get(roomName: string): Promise<any>;
    };
    endUsers: {
      createToken(externalId: string, opts?: { scopes?: string[]; expires_in?: number; agent_ids?: string[] }): Promise<any>;
    };
    webhooks: {
      set(webhookUrl: string, webhookSecret?: string): Promise<any>;
      get(): Promise<any>;
    };
  }
}
