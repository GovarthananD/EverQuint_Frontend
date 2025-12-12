import dayjs from "dayjs";

export const STATUSES = ["Backlog", "In Progress", "Done"];
export const PRIORITIES = ["Low", "Medium", "High"];

export function createTask(data = {}) {
  const now = Date.now();
  return {
    id: (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : `${now}_${Math.random().toString(36).slice(2,9)}`,
    title: data.title || "",
    description: data.description || "",
    status: data.status || "Backlog",
    priority: data.priority || "Medium",
    assignee: data.assignee || "",
    tags: Array.isArray(data.tags) ? data.tags : (data.tags ? data.tags.split(",").map(s=>s.trim()).filter(Boolean) : []),
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now
  };
}

export function relativeTime(ts) {
  return dayjs(ts).fromNow();
}
