import { NextResponse } from "next/server";
import { Resend } from "resend";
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
    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || "https://adirizki.com"
    ).replace(/\/+$/, "");
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Adi Rizki Kurniawan <halo@domainlu.com>";
    const replyTo = process.env.RESEND_REPLY_TO || undefined;

    // Extract plain email for signature display
    const emailMatch = fromEmail.match(/<([^>]+)>/);
    const senderEmail = emailMatch ? emailMatch[1] : fromEmail;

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
      senderEmail,
    });

    const isResendConfigured = Boolean(
      resendApiKey &&
        resendApiKey.startsWith("re_") &&
        !resendApiKey.includes("your_resend_api_key")
    );

    if (isResendConfigured) {
      const resend = new Resend(resendApiKey);

      const attachments: Array<{ filename: string; content: Buffer }> = [];
      const cvPath = path.join(process.cwd(), "public", "cv", cvFileName);
      if (fs.existsSync(cvPath)) {
        attachments.push({
          filename: cvFileName,
          content: fs.readFileSync(cvPath),
        });
      }

      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [to],
        replyTo,
        subject,
        html,
        attachments: attachments.length > 0 ? attachments : undefined,
      });

      if (error) {
        console.error("Resend API error:", error);
        return NextResponse.json(
          { error: error.message || "Gagal mengirim email via Resend." },
          { status: 500 }
        );
      }
    }

    // Log sent email in Supabase if configured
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
      sentViaResend: isResendConfigured,
      cvFileName,
      subject,
    });
  } catch (err) {
    console.error("Send email error:", err);
    return NextResponse.json(
      { error: "Gagal mengirim email. Cek kembali konfigurasi Resend." },
      { status: 500 }
    );
  }
}
