"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { Task } from "@/types/task";

const STORAGE_KEY = "focusboard-tasks";

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item: unknown): item is Task =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Task).id === "string" &&
        typeof (item as Task).title === "string" &&
        ["low", "medium", "high"].includes((item as Task).priority) &&
        typeof (item as Task).completed === "boolean" &&
        typeof (item as Task).createdAt === "string"
    );
  } catch {
    return [];
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const didLoad = useRef(false);

  // 首次挂载后从 localStorage 读取，避免 hydration mismatch
  useEffect(() => {
    if (didLoad.current) return;
    didLoad.current = true;
    const stored = loadTasks();
    setTasks(stored);
    setIsLoaded(true);
  }, []);

  // 数据加载完成后，tasks 变更时写回 localStorage
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, isLoaded]);

  const addTask = useCallback((title: string, priority: Task["priority"]) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const completed = !t.completed;
        return {
          ...t,
          completed,
          completedAt: completed ? new Date().toISOString() : undefined,
        };
      })
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { tasks, isLoaded, addTask, toggleTask, deleteTask };
}
