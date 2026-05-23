"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { FocusData, FocusSession, TimerState } from "@/types/focus-session";

const STORAGE_KEY = "focusboard-focus-data";
const DEFAULT_DURATION_SECONDS = 25 * 60;

function createDefaultTimer(): TimerState {
  return {
    status: "idle",
    startedAt: null,
    targetEndTime: null,
    remainingSeconds: DEFAULT_DURATION_SECONDS,
    durationSeconds: DEFAULT_DURATION_SECONDS,
    sessionId: null,
  };
}

const DEFAULT_FOCUS_DATA: FocusData = {
  timer: createDefaultTimer(),
  sessions: [],
};

function isValidTimerState(obj: unknown): obj is TimerState {
  if (!obj || typeof obj !== "object") return false;
  const t = obj as Record<string, unknown>;
  return (
    typeof t.status === "string" &&
    ["idle", "running", "paused", "completed"].includes(t.status) &&
    typeof t.remainingSeconds === "number" &&
    typeof t.durationSeconds === "number"
  );
}

function isValidFocusSession(obj: unknown): obj is FocusSession {
  if (!obj || typeof obj !== "object") return false;
  const s = obj as Record<string, unknown>;
  return (
    typeof s.id === "string" &&
    typeof s.durationMinutes === "number" &&
    typeof s.startedAt === "string" &&
    typeof s.completedAt === "string" &&
    s.status === "completed"
  );
}

function loadFocusData(): FocusData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_FOCUS_DATA, timer: createDefaultTimer() };

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { ...DEFAULT_FOCUS_DATA, timer: createDefaultTimer() };
    }

    const timer = isValidTimerState(parsed.timer)
      ? { ...parsed.timer }
      : createDefaultTimer();

    const sessions: FocusSession[] = Array.isArray(parsed.sessions)
      ? parsed.sessions.filter(isValidFocusSession)
      : [];

    // 恢复 running 状态：若 targetEndTime 已过期，原子完成本轮
    if (
      timer.status === "running" &&
      typeof timer.targetEndTime === "number" &&
      timer.sessionId !== null
    ) {
      const now = Date.now();
      if (timer.targetEndTime <= now) {
        const alreadyRecorded = sessions.some((s) => s.id === timer.sessionId);
        if (!alreadyRecorded) {
          sessions.push({
            id: timer.sessionId,
            durationMinutes: Math.round(timer.durationSeconds / 60),
            startedAt: timer.startedAt ?? new Date(now).toISOString(),
            completedAt: new Date(now).toISOString(),
            status: "completed",
          });
        }
        timer.status = "completed";
        timer.remainingSeconds = 0;
        timer.targetEndTime = null;
      }
    }

    return { timer, sessions };
  } catch {
    return { ...DEFAULT_FOCUS_DATA, timer: createDefaultTimer() };
  }
}

export function useFocusTimer() {
  const [focusData, setFocusData] = useState<FocusData>({
    ...DEFAULT_FOCUS_DATA,
    timer: createDefaultTimer(),
  });
  const [isLoaded, setIsLoaded] = useState(false);
  const didLoad = useRef(false);

  // 首次挂载后从 localStorage 读取
  useEffect(() => {
    if (didLoad.current) return;
    didLoad.current = true;
    const stored = loadFocusData();
    setFocusData(stored);
    setIsLoaded(true);
  }, []);

  // isLoaded 之后才允许写回 localStorage
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(focusData));
  }, [focusData, isLoaded]);

  // 计时 tick
  useEffect(() => {
    if (focusData.timer.status !== "running") return;

    const intervalId = setInterval(() => {
      setFocusData((prev) => {
        if (prev.timer.status !== "running") return prev;

        const remaining = Math.max(
          0,
          Math.ceil(((prev.timer.targetEndTime ?? 0) - Date.now()) / 1000)
        );

        if (remaining > 0) {
          return {
            ...prev,
            timer: { ...prev.timer, remainingSeconds: remaining },
          };
        }

        // 倒计时结束 —— 原子完成
        const sid = prev.timer.sessionId;
        if (sid && prev.sessions.some((s) => s.id === sid)) {
          // 已记录，仅更新 status
          return {
            ...prev,
            timer: {
              ...prev.timer,
              status: "completed",
              remainingSeconds: 0,
              targetEndTime: null,
            },
          };
        }

        const newSession: FocusSession = {
          id: sid ?? crypto.randomUUID(),
          durationMinutes: Math.round(prev.timer.durationSeconds / 60),
          startedAt:
            prev.timer.startedAt ?? new Date().toISOString(),
          completedAt: new Date().toISOString(),
          status: "completed",
        };

        return {
          sessions: [...prev.sessions, newSession],
          timer: {
            ...prev.timer,
            status: "completed",
            remainingSeconds: 0,
            targetEndTime: null,
          },
        };
      });
    }, 500);

    return () => clearInterval(intervalId);
  }, [focusData.timer.status]);

  const start = useCallback(() => {
    setFocusData((prev) => {
      const now = Date.now();
      const sessionId = crypto.randomUUID();
      return {
        ...prev,
        timer: {
          status: "running",
          startedAt: new Date(now).toISOString(),
          targetEndTime: now + prev.timer.durationSeconds * 1000,
          remainingSeconds: prev.timer.durationSeconds,
          durationSeconds: prev.timer.durationSeconds,
          sessionId,
        },
      };
    });
  }, []);

  const pause = useCallback(() => {
    setFocusData((prev) => {
      if (prev.timer.status !== "running") return prev;
      return {
        ...prev,
        timer: {
          ...prev.timer,
          status: "paused",
          targetEndTime: null,
          remainingSeconds: Math.max(
            0,
            Math.ceil(((prev.timer.targetEndTime ?? 0) - Date.now()) / 1000)
          ),
        },
      };
    });
  }, []);

  const resume = useCallback(() => {
    setFocusData((prev) => {
      if (prev.timer.status !== "paused") return prev;
      const now = Date.now();
      return {
        ...prev,
        timer: {
          ...prev.timer,
          status: "running",
          targetEndTime: now + prev.timer.remainingSeconds * 1000,
        },
      };
    });
  }, []);

  const reset = useCallback(() => {
    setFocusData((prev) => ({
      ...prev,
      timer: {
        status: "idle",
        startedAt: null,
        targetEndTime: null,
        remainingSeconds: prev.timer.durationSeconds,
        durationSeconds: prev.timer.durationSeconds,
        sessionId: null,
      },
    }));
  }, []);

  const startNew = useCallback(() => {
    setFocusData((prev) => {
      const now = Date.now();
      const sessionId = crypto.randomUUID();
      return {
        ...prev,
        timer: {
          status: "running",
          startedAt: new Date(now).toISOString(),
          targetEndTime: now + prev.timer.durationSeconds * 1000,
          remainingSeconds: prev.timer.durationSeconds,
          durationSeconds: prev.timer.durationSeconds,
          sessionId,
        },
      };
    });
  }, []);

  return { focusData, isLoaded, start, pause, resume, reset, startNew };
}
