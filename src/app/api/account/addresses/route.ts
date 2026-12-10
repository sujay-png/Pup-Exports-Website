import { NextResponse } from "next/server";
import {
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
    const type = body?.type === "shipping" ? "shipping" : "billing";
    const addr = body?.address || {};

    const cleanAddress: Record<string, string> = {
      first_name: String(addr.first_name || "").trim(),
      last_name: String(addr.last_name || "").trim(),
      company: String(addr.company || "").trim(),
      address_1: String(addr.address_1 || "").trim(),
      address_2: String(addr.address_2 || "").trim(),
      city: String(addr.city || "").trim(),
      state: String(addr.state || "").trim(),
      postcode: String(addr.postcode || "").trim(),
      country: String(addr.country || "IN").trim() || "IN",
    };

    if (type === "billing") {
      cleanAddress.email = String(addr.email || session.email).trim();
      cleanAddress.phone = String(addr.phone || "").trim();
    }

    const res = await wcPut(`/customers/${session.customerId}`, {
      [type]: cleanAddress,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { success: false, message: "Unable to update address in WordPress." },
        { status: 400 }
      );
    }

    const customer = JSON.parse(res.body) as WooCustomer;
    return NextResponse.json({
      success: true,
      customer,
      message: `${type === "billing" ? "Billing" : "Shipping"} address saved successfully.`,
    });
  } catch (error) {
    console.error("[Account Addresses Update Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to save address right now." },
      { status: 500 }
    );
  }
}
