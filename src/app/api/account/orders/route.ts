import { NextResponse } from "next/server";
import {
  fetchCustomerOrders,
  getAccountSession,
} from "@/lib/account/server";

export async function GET() {
  try {
    const session = await getAccountSession();
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Authentication required." },
        { status: 401 }
      );
    }

    const orders = await fetchCustomerOrders(session.customerId, session.email);
    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error("[Account Orders Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load orders right now." },
      { status: 500 }
    );
  }
}
