const STORAGE_KEY_ATTENDANCE = "ofppt_attendance";
const STORAGE_KEY_JUSTIFICATIONS = "ofppt_justifications";

export const getAttendance = () => {
  const data = localStorage.getItem(STORAGE_KEY_ATTENDANCE);
  return data ? JSON.parse(data) : [];
};

export const saveAttendanceBatch = (records) => {
  const current = getAttendance();
  const sessionIds = new Set(records.map((r) => r.sessionId));
  const filtered = current.filter((r) => !sessionIds.has(r.sessionId));
  const updated = [...filtered, ...records];
  localStorage.setItem(STORAGE_KEY_ATTENDANCE, JSON.stringify(updated));
};

export const getJustifications = () => {
  const data = localStorage.getItem(STORAGE_KEY_JUSTIFICATIONS);
  return data ? JSON.parse(data) : [];
};

export const saveJustification = (justification) => {
  const current = getJustifications();
  const updated = [...current, justification];
  localStorage.setItem(STORAGE_KEY_JUSTIFICATIONS, JSON.stringify(updated));
};

export const updateJustification = (id, updates) => {
  const current = getJustifications();
  const updated = current.map((j) => (j.id === id ? { ...j, ...updates } : j));
  localStorage.setItem(STORAGE_KEY_JUSTIFICATIONS, JSON.stringify(updated));
};

export const resetDB = () => {
  localStorage.removeItem(STORAGE_KEY_ATTENDANCE);
  localStorage.removeItem(STORAGE_KEY_JUSTIFICATIONS);
};
