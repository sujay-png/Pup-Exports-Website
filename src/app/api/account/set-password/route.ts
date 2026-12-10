import { NextResponse } from "next/server";
import {
  attachSessionCookie,
  verifySetPasswordToken,
  wcPut,
  type WooCustomer,
} from "@/lib/account/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const token = String(body?.token || "").trim();
    const password = String(body?.password || "");

    const payload = verifySetPasswordToken(token);
    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This set-password link is invalid or has expired. Please request a reset from Lost Password.",
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const res = await wcPut(`/customers/${payload.customerId}`, {
      password,
      meta_data: [{ key: "_pup_needs_password_setup", value: "0" }],
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { success: false, message: "Unable to save your new password right now." },
        { status: 400 }
      );
    }

    const customer = JSON.parse(res.body) as WooCustomer;
    const displayName =
      `${customer.first_name} ${customer.last_name}`.trim() ||
      customer.username ||
      customer.email;

    const response = NextResponse.json({
      success: true,
      message: "Your password has been set. You are now signed in.",
      customer,
    });

    attachSessionCookie(
      response,
      {
        customerId: customer.id,
        email: customer.email,
        username: customer.username,
        displayName,
        role: customer.role || "customer",
      },
      true
    );

    return response;
  } catch (error) {
    console.error("[Account Set Password Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to set password right now." },
      { status: 500 }
    );
  }
}
