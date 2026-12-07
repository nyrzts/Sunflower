// Vercel serverless function. Set PASSKEY and FINAL_LETTER in Vercel Environment Variables.
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const configuredPasskey = process.env.PASSKEY;
  const finalLetter = process.env.FINAL_LETTER;
  if (!configuredPasskey || !finalLetter) {
    return res.status(500).json({ message: "The letter is not configured yet. Please try again later." });
  }

  const submitted = typeof req.body?.passkey === "string" ? req.body.passkey : "";
  if (submitted.length > 12 || !/^\d{4,12}$/.test(submitted)) {
    return res.status(400).json({ message: "Please enter the numeric passkey." });
  }

  // Constant-time comparison for equal-length values.
  const a = Buffer.from(submitted);
  const b = Buffer.from(configuredPasskey);
  const crypto = await import("node:crypto");
  const matches = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!matches) {
    return res.status(401).json({ message: "Not quite... try again." });
  }
  return res.status(200).json({ letter: finalLetter });
}
