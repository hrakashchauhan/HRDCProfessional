import { cookies } from "next/headers";
import { users } from "@/lib/data/seed/users";
import { SESSION_COOKIE } from "./roles";
import type { AppUser } from "@/lib/data/types";

/**
 * Dev/mock session. The cookie holds `userId|role`. In B2-real this is replaced
 * by Supabase Auth / Auth.js — callers (getCurrentUser) keep the same shape.
 */
export async function getCurrentUser(): Promise<AppUser | null> {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const [id] = raw.split("|");
  return users.find((u) => u.id === id) ?? null;
}

export async function requireUser(): Promise<AppUser> {
  const user = await getCurrentUser();
  if (!user) throw new Error("Not authenticated");
  return user;
}
