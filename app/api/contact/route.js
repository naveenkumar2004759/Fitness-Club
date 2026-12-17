import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getMongoClient } from "@/lib/mongodb";

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function sendNotificationEmail({ name, email, message }) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_RECEIVER_EMAIL || user;

  if (!user || !pass || !to || pass === "your-16-char-app-password") {
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"FITNEZZ Contact" <${user}>`,
    to,
    replyTo: email,
    subject: `New Contact Message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
        <h2 style="margin: 0 0 12px; color: #1e3a8a;">New FITNEZZ Contact Message</h2>
        <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <div style="margin-top: 14px; padding: 12px; background: #f8fafc; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `,
  });

  return true;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const client = await getMongoClient();
    const dbName = process.env.MONGODB_DB || "fitnezz";
    const db = client.db(dbName);

    const doc = {
      name,
      email,
      message,
      createdAt: new Date(),
    };

    const result = await db.collection("contacts").insertOne(doc);

    let emailSent = false;
    try {
      emailSent = await sendNotificationEmail({ name, email, message });
    } catch (mailErr) {
      console.error("Failed to send contact notification email:", mailErr);
    }

    return NextResponse.json(
      { ok: true, id: result.insertedId.toString(), entry: doc, emailSent },
      { status: 201 }
    );
  } catch (err) {
    console.error("MongoDB contact insert failed:", err);
    return NextResponse.json(
      { error: "Failed to save contact message to database." },
      { status: 500 }
    );
  }
}
