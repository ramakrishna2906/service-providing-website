import nodemailer from "nodemailer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.resolve(__dirname, "../uploads");

const escapeHtml = (str) =>
  String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export function isMailerConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getNotifyRecipient() {
  return process.env.NOTIFY_EMAIL || "malladiramakrishna54@gmail.com";
}

function createTransporter() {
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function sendNewTicketEmail(ticket) {
  if (!isMailerConfigured()) {
    console.warn(
      `[mailer] Skipped email for ${ticket.ticketId} — set SMTP_USER & SMTP_PASS (Gmail App Password) in server/.env`
    );
    return { sent: false, reason: "smtp_not_configured" };
  }

  const recipient = getNotifyRecipient();
  const transporter = createTransporter();

  const attachments = [];
  if (ticket.attachment?.storedName) {
    const filePath = path.join(uploadDir, path.basename(ticket.attachment.storedName));
    if (fs.existsSync(filePath)) {
      attachments.push({
        filename: ticket.attachment.originalName || ticket.attachment.storedName,
        path: filePath,
      });
    }
  }

  const severityTag = (ticket.severity || "P3 - Normal").split(" ")[0];
  const subject = `[${severityTag}] New Ticket ${ticket.ticketId} — ${ticket.category} (${ticket.name})`;

  const text = [
    `New Support Ticket Raised — Arohaforever Services`,
    `================================================`,
    `Ticket ID:   ${ticket.ticketId}`,
    `Status:      ${ticket.status}`,
    `Severity:    ${ticket.severity}`,
    `Category:    ${ticket.category}`,
    `Plan/Est.:   ${ticket.plan || "Standard Triage"}`,
    ``,
    `From:        ${ticket.name} <${ticket.email}>`,
    `Company:     ${ticket.company || "—"}`,
    ticket.attachment?.originalName
      ? `Attachment:  ${ticket.attachment.originalName} (${Math.max(1, Math.round((ticket.attachment.sizeBytes || 0) / 1024))} KB)`
      : `Attachment:  None`,
    ``,
    `Message Typed by User:`,
    `----------------------`,
    ticket.details,
    ``,
    `Reply directly to this email to respond to ${ticket.email}.`,
  ].join("\n");

  const html = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;background:#f7f4ff;padding:24px;border-radius:16px;">
      <div style="background:#764dc4;color:#ffffff;padding:22px 24px;border-radius:12px;">
        <div style="display:inline-block;background:#d9f275;color:#20222c;font-weight:800;font-size:12px;padding:4px 10px;border-radius:999px;letter-spacing:0.06em;text-transform:uppercase;">
          New Ticket Raised
        </div>
        <h1 style="margin:12px 0 4px;font-size:22px;color:#d9f275;">${escapeHtml(ticket.ticketId)}</h1>
        <p style="margin:0;color:#f1ecff;font-size:14px;">${escapeHtml(ticket.category)} &middot; ${escapeHtml(ticket.severity)}</p>
      </div>

      <div style="background:#ffffff;border:1px solid #e4def4;border-radius:12px;padding:20px 24px;margin-top:16px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;color:#1e202b;">
          <tr><td style="padding:6px 0;color:#525568;width:130px;"><strong>From</strong></td><td style="padding:6px 0;">${escapeHtml(ticket.name)} &lt;<a href="mailto:${escapeHtml(ticket.email)}" style="color:#5d36a8;">${escapeHtml(ticket.email)}</a>&gt;</td></tr>
          <tr><td style="padding:6px 0;color:#525568;"><strong>Company</strong></td><td style="padding:6px 0;">${escapeHtml(ticket.company || "—")}</td></tr>
          <tr><td style="padding:6px 0;color:#525568;"><strong>Category</strong></td><td style="padding:6px 0;">${escapeHtml(ticket.category)}</td></tr>
          <tr><td style="padding:6px 0;color:#525568;"><strong>Severity</strong></td><td style="padding:6px 0;">${escapeHtml(ticket.severity)}</td></tr>
          <tr><td style="padding:6px 0;color:#525568;"><strong>Plan / Est.</strong></td><td style="padding:6px 0;">${escapeHtml(ticket.plan || "Standard Triage")}</td></tr>
          <tr><td style="padding:6px 0;color:#525568;"><strong>Attachment</strong></td><td style="padding:6px 0;">${ticket.attachment?.originalName ? escapeHtml(`${ticket.attachment.originalName} (${Math.max(1, Math.round((ticket.attachment.sizeBytes || 0) / 1024))} KB)`) : "None"}</td></tr>
        </table>

        <div style="margin-top:18px;padding:16px;background:#faf4e6;border-left:4px solid #764dc4;border-radius:8px;">
          <div style="font-size:12px;font-weight:800;color:#5d36a8;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">
            Message Typed by User
          </div>
          <p style="margin:0;white-space:pre-wrap;color:#1e202b;font-size:14px;line-height:1.55;">${escapeHtml(ticket.details)}</p>
        </div>

        <p style="margin:18px 0 0;font-size:12px;color:#525568;">
          Hit <strong>Reply</strong> in Gmail to respond directly to ${escapeHtml(ticket.email)}.
        </p>
      </div>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"Arohaforever Tickets" <${process.env.SMTP_USER}>`,
      to: recipient,
      replyTo: ticket.email,
      subject,
      text,
      html,
      attachments,
    });
    console.log(`[mailer] Sent new ticket alert for ${ticket.ticketId} -> ${recipient} (${info.messageId})`);
    return { sent: true, messageId: info.messageId, recipient };
  } catch (err) {
    console.error(`[mailer] Failed sending email for ${ticket.ticketId}:`, err.message);
    return { sent: false, reason: "smtp_error", error: err.message };
  }
}

export async function sendTicketCommentEmail(ticket, comment) {
  if (!isMailerConfigured()) {
    console.warn(`[mailer] Skipped comment email for ${ticket.ticketId} — SMTP not configured`);
    return { sent: false, reason: "smtp_not_configured" };
  }

  const recipient = getNotifyRecipient();
  const transporter = createTransporter();

  const subject = `[Follow-up] ${ticket.ticketId} — New Message from ${comment.author}`;
  const text = [
    `New Follow-up Message on Ticket ${ticket.ticketId}`,
    `Category: ${ticket.category} | Severity: ${ticket.severity} | Status: ${ticket.status}`,
    `Sender:   ${comment.author} (${ticket.email})`,
    ``,
    `Message:`,
    `--------`,
    comment.text,
  ].join("\n");

  const html = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;background:#f7f4ff;padding:24px;border-radius:16px;">
      <div style="background:#20222c;color:#ffffff;padding:18px 22px;border-radius:12px;">
        <div style="color:#d9f275;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;">Follow-Up Message</div>
        <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(ticket.ticketId)} &middot; ${escapeHtml(ticket.category)}</h2>
      </div>
      <div style="background:#ffffff;border:1px solid #e4def4;border-radius:12px;padding:20px 22px;margin-top:14px;">
        <p style="margin:0 0 12px;font-size:13px;color:#525568;">
          <strong>From:</strong> ${escapeHtml(comment.author)} (${escapeHtml(ticket.email)}) &nbsp;&middot;&nbsp;
          <strong>Status:</strong> ${escapeHtml(ticket.status)}
        </p>
        <div style="padding:14px 16px;background:#faf4e6;border-left:4px solid #d9f275;border-radius:8px;">
          <p style="margin:0;white-space:pre-wrap;color:#1e202b;font-size:14px;line-height:1.55;">${escapeHtml(comment.text)}</p>
        </div>
      </div>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"Arohaforever Tickets" <${process.env.SMTP_USER}>`,
      to: recipient,
      replyTo: ticket.email,
      subject,
      text,
      html,
    });
    console.log(`[mailer] Sent comment alert for ${ticket.ticketId} -> ${recipient}`);
    return { sent: true, messageId: info.messageId, recipient };
  } catch (err) {
    console.error(`[mailer] Failed sending comment email for ${ticket.ticketId}:`, err.message);
    return { sent: false, reason: "smtp_error", error: err.message };
  }
}
