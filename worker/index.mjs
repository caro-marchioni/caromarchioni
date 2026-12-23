const DOMAIN = "caromarchionireyes.com";
const RECIPIENT = "carolina.marchioni@gmail.com";
const SENDER = `info@${DOMAIN}`;
const MAX_BODY_BYTES = 16384;

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/contact") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") {
      return json({ error: "Method not allowed" }, 405);
    }

    if (request.headers.get("Origin") !== `https://${DOMAIN}`) {
      return json({ error: "Forbidden" }, 403);
    }

    if (!request.headers.get("Content-Type")?.includes("application/json")) {
      return json({ error: "Invalid content type" }, 415);
    }

    let data;

    try {
      const reader = request.body.getReader();
      const decoder = new TextDecoder();
      let body = "";
      let size = 0;

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        size += value.byteLength;

        if (size > MAX_BODY_BYTES) {
          await reader.cancel();
          return json({ error: "Request too large" }, 413);
        }

        body += decoder.decode(value, { stream: true });
      }

      body += decoder.decode();
      data = JSON.parse(body);
    } catch {
      return json({ error: "Invalid request" }, 400);
    }

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return json({ error: "Invalid request" }, 400);
    }

    const { firstName, lastName, email, message, token } = data;

    if (
      [firstName, lastName, email, message, token]
        .some(value => typeof value !== "string")
    ) {
      return json({ error: "Invalid form fields" }, 400);
    }

    if (
      !firstName.trim() ||
      firstName.length > 100 ||
      !lastName.trim() ||
      lastName.length > 100 ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message.trim() ||
      message.length > 2000 ||
      !token ||
      token.length > 2048
    ) {
      return json({ error: "Please check your form fields." }, 400);
    }

    if (!env.TURNSTILE_SECRET_KEY) {
      return json({ error: "Service temporarily unavailable." }, 503);
    }

    try {
      const verification = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: token
          })
        }
      );

      const result = await verification.json();

      if (
        !verification.ok ||
        !result.success ||
        result.hostname !== DOMAIN ||
        result.action !== "contact"
      ) {
        return json({
          error: "Security verification failed. Please try again."
        }, 403);
      }
    } catch {
      return json({ error: "Security verification unavailable." }, 503);
    }

    try {
      await env.EMAIL.send({
        from: SENDER,
        to: RECIPIENT,
        replyTo: email,
        subject: "New website enquiry",
        text: [
          "New enquiry from caromarchionireyes.com",
          "",
          `Name: ${firstName.trim()} ${lastName.trim()}`,
          `Email: ${email}`,
          "",
          "Message:",
          message.trim()
        ].join("\n")
      });

      return json({ success: true });
    } catch {
      return json({
        error: "Unable to send your message. Please try again."
      }, 502);
    }
  }
};
