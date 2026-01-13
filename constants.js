import { UserRole } from "./types";

export const GROUPS = [
  { id: "g1", name: "DEV101", program: "Fullstack Development" },
  { id: "g2", name: "ID102", program: "Infrastructure Digital" },
];

export const MODULES = [
  { id: "m1", name: "React Native Development" },
  { id: "m2", name: "Database Management with SQL" },
  { id: "m3", name: "Communication Skills" },
];

export const USERS = [
  { id: "u1", name: "Admin User", email: "admin@ofppt.ma", role: UserRole.ADMIN },
  { id: "u2", name: "John Formateur", email: "teacher@ofppt.ma", role: UserRole.TEACHER },
  { id: "s1", name: "Anas Benjelloun", email: "s1@ofppt.ma", role: UserRole.STUDENT, groupId: "g1" },
  { id: "s2", name: "Sara El Fassi", email: "s2@ofppt.ma", role: UserRole.STUDENT, groupId: "g1" },
  { id: "s3", name: "Youssef Alami", email: "s3@ofppt.ma", role: UserRole.STUDENT, groupId: "g2" },
];

export const INITIAL_SESSIONS = [
  { id: "sess1", groupId: "g1", moduleId: "m1", teacherId: "u2", date: new Date().toISOString().split("T")[0], startTime: "08:30", endTime: "11:00" },
  { id: "sess2", groupId: "g1", moduleId: "m2", teacherId: "u2", date: new Date().toISOString().split("T")[0], startTime: "11:15", endTime: "13:30" },
  { id: "sess3", groupId: "g2", moduleId: "m1", teacherId: "u2", date: new Date().toISOString().split("T")[0], startTime: "14:30", endTime: "18:30" },
];
