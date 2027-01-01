import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "node:fs";
import path from "node:path";
import {
  buildApplicationEmailHtml,
  buildApplicationSubject,
} from "@/lib/email-template";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Locale } from "@/data/portfolio";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const to = String(body?.to ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const role = String(body?.role ?? "").trim();
    const hrName = String(body?.hrName ?? "").trim();
    const locale: Locale = body?.locale === "en" ? "en" : "id";
    const selectedSlugs: string[] = Array.isArray(body?.selectedSlugs)
      ? body.selectedSlugs
      : [];
    const customMessage = String(body?.customMessage ?? "").trim();
    const subjectInput = String(body?.subject ?? "").trim();

    if (!to.includes("@") || !company || !role) {
      return NextResponse.json(
        { error: "Mohon lengkapi Email HRD, nama perusahaan, dan posisi." },
        { status: 400 }
      );
    }

    const cvFileName = locale === "en" ? "CV_ATS_EN.pdf" : "CV_ATS_ID.pdf";
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://adirizki.com";
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const fromName = process.env.SMTP_FROM_NAME || "Adi Rizki Kurniawan";

    const subject =
      subjectInput || buildApplicationSubject({ locale, role, company });
    const html = buildApplicationEmailHtml({
      locale,
      company,
      role,
      hrName,
      selectedSlugs,
      customMessage,
      siteUrl,
      cvFileName,
      senderEmail: smtpUser || "halo@domainlu.com",
    });

    const isSmtpConfigured = Boolean(
      smtpHost &&
        smtpUser &&
        smtpPass &&
        !smtpPass.includes("your-hostinger-email-password")
    );

    if (isSmtpConfigured) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const attachments: Array<{ filename: string; path: string }> = [];
      const cvPath = path.join(process.cwd(), "public", "cv", cvFileName);
      if (fs.existsSync(cvPath)) {
        attachments.push({ filename: cvFileName, path: cvPath });
      }

      await transporter.sendMail({
        from: `"${fromName}" <${smtpUser}>`,
        to,
        subject,
        html,
        attachments,
      });
    }

    // Log to Supabase if configured (graceful if auth/RLS blocks in anon mode)
    const supabase = createServerSupabase();
    if (supabase) {
      await supabase.from("email_logs").insert([
        {
          recipient: to,
          subject,
          locale,
          attached_cv: cvFileName,
        },
      ]);
    }

    return NextResponse.json({
      ok: true,
      sentViaSmtp: isSmtpConfigured,
      cvFileName,
      subject,
    });
  } catch (err) {
    console.error("Send email error:", err);
    return NextResponse.json(
      { error: "Gagal mengirim email. Cek kembali konfigurasi SMTP Hostinger." },
      { status: 500 }
    );
  }
}
