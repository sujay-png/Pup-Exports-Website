import { NextResponse } from "next/server";
import {
  fetchCustomerDownloads,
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

    const downloads = await fetchCustomerDownloads(session.customerId);
    return NextResponse.json({ success: true, downloads });
  } catch (error) {
    console.error("[Account Downloads Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load downloads right now." },
      { status: 500 }
    );
  }
}
