"use server";

import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import { z } from "zod";
import { homePath } from "@/lib/catalog";
import { normalizeLocale } from "@/lib/constants";
import { hashPassword, verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, getRequestLocale, setLocaleCookie } from "@/lib/session";

export type AuthState = { error?: string };

const emailSchema = z.string().trim().email().max(254);

export async function signIn(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const email = emailSchema.safeParse(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  if (!email.success || password.length < 1 || password.length > 200) {
    return { error: "invalid_credentials" };
  }

  await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  const user = await prisma.user.findUnique({
    where: { email: email.data.toLowerCase() },
  });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "invalid_credentials" };
  }

  await createSession(user.id);
  await setLocaleCookie(normalizeLocale(user.locale));
  redirect(homePath(user));
}

export async function signUp(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = emailSchema.safeParse(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (name.length < 2 || name.length > 80) return { error: "name" };
  if (!email.success) return { error: "email" };
  if (password.length < 8) return { error: "password_short" };
  if (password.length > 200) return { error: "password_long" };
  if (password !== confirm) return { error: "password_mismatch" };

  const locale = await getRequestLocale();
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email: email.data.toLowerCase(),
        passwordHash: await hashPassword(password),
        locale,
        isAdmin: false,
      },
    });
    await createSession(user.id);
    await setLocaleCookie(locale);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "email_taken" };
    }
    throw error;
  }

  redirect("/market");
}

export async function signOut() {
  await destroySession();
  redirect("/sign-in");
}
