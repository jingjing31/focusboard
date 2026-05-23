export interface FocusSession {
  id: string;
  durationMinutes: number;
  startedAt: string;
  completedAt: string;
  status: "completed";
}

export interface TimerState {
  status: "idle" | "running" | "paused" | "completed";
  startedAt: string | null;
  targetEndTime: number | null;
  remainingSeconds: number;
  durationSeconds: number;
  sessionId: string | null;
}

export interface FocusData {
  timer: TimerState;
  sessions: FocusSession[];
}
