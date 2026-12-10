import { NextResponse } from "next/server";
import {
  createSetPasswordToken,
  createWooCustomer,
  findCustomerByIdentifier,
  generateUniqueUsername,
  sendWelcomeEmailViaWordPress,
} from "@/lib/account/server";
import { buildWelcomeEmailHtml } from "@/lib/account/welcomeEmailTemplate";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    let customer = await findCustomerByIdentifier(email);

    if (customer) {
      const needsPasswordSetup = customer.meta_data?.some(
        (m) => m.key === "_pup_needs_password_setup" && String(m.value) === "1"
      );
      if (!needsPasswordSetup) {
        return NextResponse.json(
          {
            success: false,
            message:
              "An account is already registered with your email address. Please log in.",
          },
          { status: 400 }
        );
      }
    } else {
      const username = await generateUniqueUsername(email);
      const created = await createWooCustomer({
        email,
        username,
        metaData: [{ key: "_pup_needs_password_setup", value: "1" }],
      });

      if (!created.ok) {
        return NextResponse.json(
          { success: false, message: created.error },
          { status: 400 }
        );
      }

      customer = created.customer;
    }

    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://pupexports.com";
    const cleanOrigin = origin.replace(/\/+$/, "");

    const token = createSetPasswordToken({
      customerId: customer.id,
      email: customer.email,
      username: customer.username,
    });

    const setPasswordUrl = `${cleanOrigin}/my-account/set-password?token=${encodeURIComponent(token)}`;
    const myAccountUrl = `${cleanOrigin}/my-account`;

    const html = buildWelcomeEmailHtml({
      username: customer.username,
      setPasswordUrl,
      myAccountUrl,
      siteUrl: cleanOrigin,
    });

    await sendWelcomeEmailViaWordPress({
      email: customer.email,
      username: customer.username,
      subject: "Your PUP Exports Pvt Ltd account has been created!",
      html,
    });

    return NextResponse.json({
      success: true,
      username: customer.username,
      email: customer.email,
      message:
        "Registration successful. Please check your email to set your password.",
    });
  } catch (error) {
    console.error("[Account Register Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to create your account right now." },
      { status: 500 }
    );
  }
}
