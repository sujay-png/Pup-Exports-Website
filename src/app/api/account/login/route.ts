import { NextResponse } from "next/server";
import {
  attachSessionCookie,
  findCustomerByIdentifier,
  verifyWordPressLogin,
} from "@/lib/account/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const identifier = String(body?.identifier || body?.email || "").trim();
    const password = String(body?.password || "");
    const rememberMe = Boolean(body?.rememberMe ?? true);

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, message: "Username/email and password are required." },
        { status: 400 }
      );
    }

    const isValid = await verifyWordPressLogin(identifier, password);
    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid username/email or password. Please try again.",
        },
        { status: 401 }
      );
    }

    const customer = await findCustomerByIdentifier(identifier);
    if (!customer) {
      return NextResponse.json(
        {
          success: false,
          message: "Account authenticated but profile could not be loaded.",
        },
        { status: 404 }
      );
    }

    const displayName =
      `${customer.first_name} ${customer.last_name}`.trim() ||
      customer.username ||
      customer.email;

    const response = NextResponse.json({
      success: true,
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
      rememberMe
    );

    return response;
  } catch (error) {
    console.error("[Account Login Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}
