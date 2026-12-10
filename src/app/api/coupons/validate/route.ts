import { NextResponse } from "next/server";
import { validateWooCoupon } from "@/lib/wordpress/coupons";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = typeof body?.code === "string" ? body.code : "";
    const items = Array.isArray(body?.items) ? body.items : [];

    if (items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Add a product to your basket first." },
        { status: 400 }
      );
    }

    const result = await validateWooCoupon(code, items);
    if (!result.ok) {
      return NextResponse.json(
        { success: false, message: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      coupon: result.coupon,
    });
  } catch (error) {
    console.error("[Coupon Validate Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to validate coupon." },
      { status: 500 }
    );
  }
}
