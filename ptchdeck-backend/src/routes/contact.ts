import { Router, Request, Response } from "express";
import { Resend } from "resend";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { name, email, message } = req.body;

  if (!email || !message) {
    res.status(400).json({ error: "Email and message are required" });
    return;
  }

  try {
    await resend.emails.send({
      from: "PtchDeck Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL!,
      subject: `PtchDeck Contact: ${name || "Anonymous"}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      replyTo: email,
    });
    res.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

export default router;
