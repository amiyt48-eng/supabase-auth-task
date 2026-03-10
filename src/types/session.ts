export interface SessionLog {
  user_id: string;
  session_start: string;
  session_end?: string;
  duration_seconds?: number;
}