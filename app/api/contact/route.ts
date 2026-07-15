import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX_LENGTH = 100;
const MESSAGE_MAX_LENGTH = 2000;

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !phone || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "All fields are required." },
      { status: 400 },
    );
  }

  if (name.length > NAME_MAX_LENGTH) {
    return NextResponse.json(
      { ok: false, error: `Name must be at most ${NAME_MAX_LENGTH} characters.` },
      { status: 400 },
    );
  }

  if (!/^\d+$/.test(phone)) {
    return NextResponse.json(
      { ok: false, error: "Phone number must contain digits only." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (message.length > MESSAGE_MAX_LENGTH) {
    return NextResponse.json(
      {
        ok: false,
        error: `Message must be at most ${MESSAGE_MAX_LENGTH} characters.`,
      },
      { status: 400 },
    );
  }

  // Simulated submit — no real backend destination yet.
  await new Promise((resolve) => setTimeout(resolve, 450));

  return NextResponse.json({
    ok: true,
    message: "Message received.",
  });
}
