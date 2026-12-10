import { NextResponse } from "next/server";
import {
  clearSessionCookie,
  fetchCustomerById,
  fetchCustomerOrders,
  getAccountSession,
  wcPut,
} from "@/lib/account/server";

export async function GET() {
  try {
    const session = await getAccountSession();
    if (!session) {
      return NextResponse.json({ authenticated: false, customer: null });
    }

    let customer = await fetchCustomerById(session.customerId);
    if (!customer) {
      const res = NextResponse.json({ authenticated: false, customer: null });
      clearSessionCookie(res);
      return res;
    }

    // Backfill customer profile/addresses from their latest order if empty (e.g., earlier guest checkout)
    const missingAddress = !customer.billing?.address_1 && !customer.billing?.city;
    const missingName = !customer.first_name && !customer.last_name;
    if (missingAddress || missingName) {
      const orders = await fetchCustomerOrders(customer.id, customer.email);
      const latestWithBilling = orders.find(
        (o) => o.billing?.address_1 || o.billing?.city || o.billing?.first_name
      );
      if (latestWithBilling) {
        const updatePayload: Record<string, unknown> = {};
        if (missingName && latestWithBilling.billing?.first_name) {
          updatePayload.first_name = latestWithBilling.billing.first_name;
          updatePayload.last_name = latestWithBilling.billing.last_name || "";
        }
        if (missingAddress && latestWithBilling.billing) {
          updatePayload.billing = latestWithBilling.billing;
          if (!customer.shipping?.address_1 && latestWithBilling.shipping?.address_1) {
            updatePayload.shipping = latestWithBilling.shipping;
          } else if (!customer.shipping?.address_1) {
            updatePayload.shipping = {
              first_name: latestWithBilling.billing.first_name || "",
              last_name: latestWithBilling.billing.last_name || "",
              company: latestWithBilling.billing.company || "",
              address_1: latestWithBilling.billing.address_1 || "",
              address_2: latestWithBilling.billing.address_2 || "",
              city: latestWithBilling.billing.city || "",
              state: latestWithBilling.billing.state || "",
              postcode: latestWithBilling.billing.postcode || "",
              country: latestWithBilling.billing.country || "IN",
            };
          }
        }
        if (Object.keys(updatePayload).length > 0) {
          const putRes = await wcPut(`/customers/${customer.id}`, updatePayload);
          if (putRes.status >= 200 && putRes.status < 300) {
            customer = JSON.parse(putRes.body);
          }
        }
      }
    }

    return NextResponse.json({
      authenticated: true,
      customer,
    });
  } catch (error) {
    console.error("[Account Me Error]", error);
    return NextResponse.json({ authenticated: false, customer: null });
  }
}
