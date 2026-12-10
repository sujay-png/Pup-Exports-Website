import { NextResponse } from "next/server";
import { triggerWordPressLostPassword } from "@/lib/account/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userLogin = String(body?.userLogin || body?.email || "").trim();
    if (!userLogin) {
      return NextResponse.json(
        { success: false, message: "Please enter your username or email address." },
        { status: 400 }
      );
    }

    const result = await triggerWordPressLostPassword(userLogin);
    return NextResponse.json(
      { success: result.ok, message: result.message },
      { status: result.ok ? 200 : 404 }
    );
  } catch (error) {
    console.error("[Account Forgot Password Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to request password reset right now." },
      { status: 500 }
    );
  }
}
