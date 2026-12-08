import { NextRequest, NextResponse } from "next/server";
import {
  attachAdminSessionCookie,
  authenticateAdminLogin,
} from "@/lib/auth/admin";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const result = await authenticateAdminLogin(body.email || "", body.password || "");

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    const res = NextResponse.json({
      success: true,
      user: {
        email: result.session.email,
        name: result.session.name,
        role: result.session.role,
        mode: result.session.mode,
      },
    });

    await attachAdminSessionCookie(res, req, result.session);
    return res;
  } catch (err: unknown) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Unable to complete sign in." },
      { status: 500 }
    );
  }
}
