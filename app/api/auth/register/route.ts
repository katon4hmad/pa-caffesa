import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  createSession,
  createUser,
  SESSION_COOKIE_NAME,
  shouldUseSecureCookie,
} from "@/app/lib/auth";

type RegisterBody = {
  name?: unknown;
  email?: unknown;
  password?: unknown;
};

function isRecord(value: unknown): value is RegisterBody {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: "Data pendaftaran tidak valid." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json(
      { error: "Nama harus terdiri dari 2 sampai 80 karakter." },
      { status: 400 },
    );
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Alamat email tidak valid." }, { status: 400 });
  }

  if (
    password.length < 8 ||
    password.length > 72 ||
    new TextEncoder().encode(password).length > 72
  ) {
    return NextResponse.json(
      { error: "Kata sandi harus 8–72 karakter UTF-8." },
      { status: 400 },
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = createUser(name, email, passwordHash);

  if (!user) {
    return NextResponse.json(
      { error: "Email sudah terdaftar. Silakan masuk." },
      { status: 409 },
    );
  }

  const session = createSession(user.id);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, session.token, {
    httpOnly: true,
    secure: shouldUseSecureCookie(request),
    sameSite: "lax",
    path: "/",
    expires: new Date(session.expiresAt),
  });

  return NextResponse.json({ user }, { status: 201 });
}
