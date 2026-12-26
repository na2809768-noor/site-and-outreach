import { checkSecret, createSession } from "../../../lib/session";
import { sessionCookie } from "../../../lib/session-cookie";

  
  
  export async function POST(request: Request) {
  // YOUR TURN start login-handler
  try {
    const body = await request.json();
    const secret = body?.secret;

    if (typeof secret !== "string" || !checkSecret(secret)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const session = await createSession();

    return Response.json(
      { success: true },
      {
        status: 200,
        headers: {
          "Set-Cookie": sessionCookie(session.id),
        },
      }
    );
  } catch {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  } 
  } 
    // Chapter 4.10. Check the secret, create the session, set the cookie.

// YOUR TURN end login-handler



