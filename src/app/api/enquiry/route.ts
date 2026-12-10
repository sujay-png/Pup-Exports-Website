import dns from "node:dns";
import https from "node:https";
import { NextResponse } from "next/server";

dns.setDefaultResultOrder("ipv4first");

function resolveWordPressUrl(): string {
  const raw = (
    process.env.WORDPRESS_URL ||
    process.env.NEXT_PUBLIC_WORDPRESS_URL ||
    "https://pupexports.com"
  )
    .trim()
    .replace(/^["']+|["';]+$/g, "")
    .replace(/\/+$/, "");

  try {
    return new URL(raw).toString().replace(/\/+$/, "");
  } catch {
    return "https://pupexports.com";
  }
}

const WORDPRESS_URL = resolveWordPressUrl();

function postJsonIPv4(
  targetUrl: string,
  headers: Record<string, string>,
  payload: string
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: `${parsed.pathname}${parsed.search}`,
        method: "POST",
        family: 4,
        timeout: 60000,
        headers: {
          ...headers,
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 500,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error("WordPress enquiry request timed out."));
    });
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const formType = body?.form_type === "bespoke" ? "bespoke" : "contact";
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";

    if (!name || !email) {
      return NextResponse.json(
        { success: false, message: "Name and email are required." },
        { status: 400 }
      );
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "PUPExports-NextApp/1.0",
    };

    if (process.env.WP_ENQUIRY_SECRET) {
      headers["X-PUP-Enquiry-Secret"] = process.env.WP_ENQUIRY_SECRET;
    }

    const payload = JSON.stringify({
      ...body,
      form_type: formType,
      name,
      email,
    });

    const wpResponse = await postJsonIPv4(
      `${WORDPRESS_URL}/wp-json/pup-enquiries/v1/submit`,
      headers,
      payload
    );

    let data: { id?: number; message?: string } | null = null;
    try {
      data = JSON.parse(wpResponse.body);
    } catch {
      data = null;
    }

    if (wpResponse.status < 200 || wpResponse.status >= 300) {
      return NextResponse.json(
        {
          success: false,
          message:
            data?.message ||
            "WordPress enquiry endpoint returned an error. Ensure the snippet/plugin is active.",
        },
        { status: wpResponse.status }
      );
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
      message: data?.message || "Enquiry submitted successfully.",
    });
  } catch (error) {
    console.error("[Enquiry API Error]", error);
    const detail = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        success: false,
        message: `Unable to submit enquiry (${detail}).`,
      },
      { status: 500 }
    );
  }
}
