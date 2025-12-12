import { writeStorage } from "../../utils/storage";

/**
 * We use schemaVersion in storage payload:
 * { schemaVersion: number, tasks: [] }
 *
 * This function accepts current raw data and returns { migrated, tasks, message }
 * and writes migrated result back when needed.
 */

const CURRENT_VERSION = 2;

export function migrateIfNeeded(raw) {
  // raw could be null (no data), legacy array, or object with schemaVersion
  if (!raw) return { migrated: false, tasks: [], message: null };

  // If it's an object with schemaVersion
  if (raw.schemaVersion) {
    if (raw.schemaVersion === CURRENT_VERSION) {
      return { migrated: false, tasks: raw.tasks || [], message: null };
    }
    // (No other versions defined) but we could handle downgrades here
  }

  // Legacy shape: assume raw is array of tasks (v1). Transform to v2.
  if (Array.isArray(raw)) {
    const tasks = raw.map((t) => ({
      ...t,
      tags: t.tags || [],
      assignee: t.assignee || "",
      createdAt: t.createdAt || Date.now(),
      updatedAt: t.updatedAt || Date.now()
    }));
    const payload = { schemaVersion: CURRENT_VERSION, tasks };
    writeStorage(payload);
    return { migrated: true, tasks, message: `Storage migrated to v${CURRENT_VERSION}` };
  }

  // Fallback
  return { migrated: false, tasks: raw.tasks || [], message: null };
}
