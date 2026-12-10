import { NextResponse } from "next/server";
import {
  attachSessionCookie,
  getAccountSession,
  wcPut,
  type WooCustomer,
} from "@/lib/account/server";

export async function PUT(request: Request) {
  try {
    const session = await getAccountSession();
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Authentication required." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const firstName = String(body?.firstName || "").trim();
    const lastName = String(body?.lastName || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const newPassword = String(body?.newPassword || "");

    if (!firstName || !lastName || !email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, message: "First name, last name, and email are required." },
        { status: 400 }
      );
    }

    if (newPassword && newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: "New password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const updatePayload: Record<string, unknown> = {
      first_name: firstName,
      last_name: lastName,
      email,
    };

    if (newPassword) {
      updatePayload.password = newPassword;
    }

    const res = await wcPut(`/customers/${session.customerId}`, updatePayload);
    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { success: false, message: "Unable to update account details in WordPress." },
        { status: 400 }
      );
    }

    const customer = JSON.parse(res.body) as WooCustomer;
    const response = NextResponse.json({
      success: true,
      customer,
      message: "Account details updated successfully.",
    });

    attachSessionCookie(
      response,
      {
        customerId: customer.id,
        email: customer.email,
        username: customer.username,
        displayName:
          `${customer.first_name} ${customer.last_name}`.trim() ||
          customer.username,
        role: customer.role || session.role,
      },
      true
    );

    return response;
  } catch (error) {
    console.error("[Account Profile Update Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to update account details right now." },
      { status: 500 }
    );
  }
}
