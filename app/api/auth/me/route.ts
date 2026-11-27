import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  findUserBySession,
  SESSION_COOKIE_NAME,
} from "@/app/lib/auth";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const user = findUserBySession(token);
  if (!user) {
    cookieStore.delete(SESSION_COOKIE_NAME);
    return NextResponse.json({ user: null }, { status: 401 });
  }

  return NextResponse.json({ user });
}
