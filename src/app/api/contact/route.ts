import { NextResponse } from "next/server";

// Sends the contact form through Resend's REST API (no SDK needed).
// Env: RESEND_API_KEY (required), CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.

export const runtime = "nodejs";

const MAX = { name: 120, email: 200, phone: 40, message: 5000 };

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website, 200)) {
    return NextResponse.json({ success: true });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const message = clean(body.message, MAX.message);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please fill in your name, a valid email and a message." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "Email is not configured yet." },
      { status: 500 }
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || "me@ismaelsilva.com";
  const from =
    process.env.CONTACT_FROM_EMAIL || "Base Logic Labs <onboarding@resend.dev>";

  const html = `
    <h2>New message from the Base Logic Labs site</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone) || "-"}</p>
    <p><strong>Project details:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;
  const text = `Name: ${name}\nEmail: ${email}\nPhone: ${
    phone || "-"
  }\n\n${message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New project enquiry from ${name}`.replace(/[\r\n]+/g, " "),
        html,
        text,
      }),
    });

    if (!res.ok) {
      console.error("contact: Resend error", res.status, await res.text());
      return NextResponse.json(
        { error: "We could not send your message. Please try again." },
        { status: 502 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("contact: Resend request failed", error);
    return NextResponse.json(
      { error: "We could not send your message. Please try again." },
      { status: 502 }
    );
  }
}
