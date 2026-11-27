import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  deleteSession,
  SESSION_COOKIE_NAME,
} from "@/app/lib/auth";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) deleteSession(token);
  cookieStore.delete(SESSION_COOKIE_NAME);

  return NextResponse.json({ pesan: "Berhasil keluar." });
}
