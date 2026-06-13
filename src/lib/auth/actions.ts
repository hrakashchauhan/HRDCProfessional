"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "@/lib/data/seed/users";
import { SESSION_COOKIE, roleMeta } from "./roles";

/** Dev sign-in: set the session cookie for a demo user and go to their landing. */
export async function signInAs(userId: string) {
  const user = users.find((u) => u.id === userId);
  if (!user) return;
  const store = await cookies();
  store.set(SESSION_COOKIE, `${user.id}|${user.role}`, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect(user.role === "admin" ? "/admin" : roleMeta[user.role as Exclude<typeof user.role, "guest">].landing);
}

export async function signOut() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/");
}
