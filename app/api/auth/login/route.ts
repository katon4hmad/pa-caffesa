import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  createSession,
  findUserByEmail,
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
  shouldUseSecureCookie,
} from "@/app/lib/auth";

type LoginBody = {
  email?: unknown;
  password?: unknown;
};

function isRecord(value: unknown): value is LoginBody {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }

  if (!isRecord(body) || typeof body.email !== "string" || typeof body.password !== "string") {
    return NextResponse.json(
      { error: "Email dan kata sandi wajib diisi." },
      { status: 400 },
    );
  }

  const email = body.email.trim().toLowerCase();
  const user = email.length <= 254 ? findUserByEmail(email) : undefined;
  const validPassword =
    !!user &&
    body.password.length <= 72 &&
    (await bcrypt.compare(body.password, user.password_hash));

  if (!user || !validPassword) {
    return NextResponse.json(
      { error: "Email atau kata sandi salah." },
      { status: 401 },
    );
  }

  const session = createSession(user.id);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, session.token, {
    httpOnly: true,
    secure: shouldUseSecureCookie(request),
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });

  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email },
  });
}
