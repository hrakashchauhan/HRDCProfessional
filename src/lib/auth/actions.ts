"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "@/lib/data/seed/users";
import { SESSION_COOKIE } from "./roles";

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
  // Admin console is built in B4; until then admins land on the app.
  redirect("/app");
}

export async function signOut() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/");
}
