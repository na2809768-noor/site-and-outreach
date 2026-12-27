import { NextRequest } from "next/server";
import { getDb } from "../../../lib/db";
import { createReachout, validateReachout } from "../../../lib/reachouts";
import { readSession } from "../../../lib/session";

export async function POST(request: NextRequest) {
  const session = await readSession(request.cookies.get("session")?.value);

  if (!session) {
    return Response.json(
      { error: "Login is required." },
      { status: 401 },
    );
  }

  let input;

  try {
    input = await request.json();
  } catch {
    return Response.json(
      { error: "Please send valid JSON." },
      { status: 400 },
    );
  }

  const db = getDb();
  const validation = await validateReachout(db, input);

  if (!validation.ok) {
    return Response.json(
      { error: validation.error },
      { status: 400 },
    );
  }

  const id = await createReachout(db, validation.value);

  return Response.json({ id }, { status: 201 });
}