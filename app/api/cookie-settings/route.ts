import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const CONSENT_COOKIE = "cookie_consent";
const THEME_COOKIE = "teachmatch_theme";
const YEAR = 60 * 60 * 24 * 365;

export async function GET() {
  const store = await cookies();
  const savedConsent = store.get(CONSENT_COOKIE)?.value;
  const savedTheme = store.get(THEME_COOKIE)?.value;
  return NextResponse.json(
    {
      consent: savedConsent === "all" || savedConsent === "essential" ? savedConsent : null,
      theme: savedTheme === "dark" || savedTheme === "light" ? savedTheme : null,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function POST(request: Request) {
  const requestOrigin = request.headers.get("origin");
  if (!requestOrigin || requestOrigin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  }

  let body: { consent?: unknown; theme?: unknown };
  try {
    body = await request.json() as { consent?: unknown; theme?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid settings." }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
  const cookieFlags = { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/", maxAge: YEAR };

  if (body.consent === "all" || body.consent === "essential") {
    response.cookies.set(CONSENT_COOKIE, body.consent, cookieFlags);
    if (body.consent === "essential") response.cookies.set(THEME_COOKIE, "", { ...cookieFlags, maxAge: 0 });
    return response;
  }

  if (body.theme === "light" || body.theme === "dark") {
    const store = await cookies();
    if (store.get(CONSENT_COOKIE)?.value !== "all") {
      return NextResponse.json({ error: "Optional cookie consent is required." }, { status: 403 });
    }
    response.cookies.set(THEME_COOKIE, body.theme, cookieFlags);
    return response;
  }

  return NextResponse.json({ error: "Choose a valid cookie setting." }, { status: 400 });
}
