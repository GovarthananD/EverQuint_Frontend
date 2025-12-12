import { useState, useEffect, useCallback } from "react";
import { readStorage, writeStorage } from "../../utils/storage";
import { migrateIfNeeded } from "./migrations";
import { createTask as mkTask } from "./taskUtils";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [migrationMessage, setMigrationMessage] = useState(null);
  const [storageError, setStorageError] = useState(null);

  useEffect(() => {
    try {
      const raw = readStorage();
      const { migrated, tasks: loaded, message } = migrateIfNeeded(raw);
      if (migrated && message) setMigrationMessage(message);
      if (loaded) setTasks(loaded);
    } catch (e) {
      console.error("useTasks load error", e);
      setStorageError("Storage unavailable");
    }
  }, []);

  // persist helper wraps schema
  const persist = useCallback((nextTasks) => {
    try {
      writeStorage({ schemaVersion: 2, tasks: nextTasks });
      setTasks(nextTasks);
      return true;
    } catch (e) {
      console.error(e);
      setStorageError("Failed to write storage");
      return false;
    }
  }, []);

  const addTask = useCallback((payload) => {
    const t = mkTask(payload);
    persist([t, ...tasks]);
    return t;
  }, [tasks, persist]);

  const updateTask = useCallback((id, updates) => {
    const next = tasks.map(t => t.id === id ? { ...t, ...updates, updatedAt: Date.now() } : t);
    persist(next);
    return next;
  }, [tasks, persist]);

  const deleteTask = useCallback((id) => {
    const next = tasks.filter(t => t.id !== id);
    persist(next);
    return next;
  }, [tasks, persist]);

  const moveTask = useCallback((id, status) => {
    const next = tasks.map(t => t.id === id ? { ...t, status, updatedAt: Date.now() } : t);
    persist(next);
    return next;
  }, [tasks, persist]);

  return { tasks, addTask, updateTask, deleteTask, moveTask, migrationMessage, storageError };
}
