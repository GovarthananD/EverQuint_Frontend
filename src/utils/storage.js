export const STORAGE_KEY = "team_board_storage_v1";

export function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error("readStorage error", e);
    return null;
  }
}

export function writeStorage(payload) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (e) {
    console.error("writeStorage error", e);
    return false;
  }
}
