import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email().optional().or(z.literal("")),
  projectType: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().max(1000).optional()
});

export async function POST(req: Request) {
  try {
    const parsed = leadSchema.parse(await req.json());

    const requiredEnv = [
      process.env.SMTP_HOST,
      process.env.SMTP_PORT,
      process.env.SMTP_USER,
      process.env.SMTP_PASS,
      process.env.LEADS_TO_EMAIL
    ];

    if (requiredEnv.some((value) => !value)) {
      return NextResponse.json({ error: "Email pipeline not configured" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: `"Rathore Interiors Website" <${process.env.SMTP_USER}>`,
      to: process.env.LEADS_TO_EMAIL,
      subject: "New Website Consultation Request",
      text: `
Name: ${parsed.name}
Phone: ${parsed.phone}
Email: ${parsed.email || "NA"}
Project Type: ${parsed.projectType || "NA"}
Budget: ${parsed.budget || "NA"}
Message: ${parsed.message || "NA"}
      `.trim()
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid or failed request" }, { status: 400 });
  }
}
