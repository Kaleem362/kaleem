import nodemailer from 'nodemailer';
import type { IncomingMessage, ServerResponse } from 'node:http';

const mailbox = 'gulkhan97115@gmail.com';
const maxBodyBytes = 16 * 1024;
const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

type ContactRequest = IncomingMessage & { body?: unknown };

function sendJson(response: ServerResponse, status: number, success = false) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify({ success }));
}

async function readJson(request: ContactRequest): Promise<unknown> {
  if (request.body !== undefined && typeof request.body !== 'string' && !Buffer.isBuffer(request.body)) {
    return request.body;
  }

  if (typeof request.body === 'string' || Buffer.isBuffer(request.body)) {
    if (Buffer.byteLength(request.body) > maxBodyBytes) return null;
    return JSON.parse(request.body.toString());
  }

  let length = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    length += Buffer.byteLength(chunk);
    if (length > maxBodyBytes) return null;
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function createContactHandler(appPassword?: string) {
  const password = appPassword?.replace(/\s/g, '');
  const transporter = password
    ? nodemailer.createTransport({
      service: 'gmail',
      auth: { user: mailbox, pass: password },
      connectionTimeout: 7000,
      greetingTimeout: 7000,
      socketTimeout: 12000,
    })
    : null;

  return async function contact(request: ContactRequest, response: ServerResponse) {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST');
      return sendJson(response, 405);
    }

    if (request.headers['sec-fetch-site'] === 'cross-site') return sendJson(response, 403);
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] ?? '')) return sendJson(response, 415);
    if (Number(request.headers['content-length']) > maxBodyBytes) return sendJson(response, 413);

    let payload: unknown;
    try {
      payload = await readJson(request);
    } catch {
      return sendJson(response, 400);
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return sendJson(response, 400);
    const { botcheck, name, email, subject, message } = payload as Record<string, unknown>;
    if (botcheck) return sendJson(response, 400);
    if (
      typeof name !== 'string' || !name.trim() || name.length > 100 ||
      typeof email !== 'string' || email.length > 254 || !emailPattern.test(email) ||
      typeof subject !== 'string' || !subject.trim() || subject.length > 140 || /[\r\n]/.test(subject) ||
      typeof message !== 'string' || !message.trim() || message.length > 2000
    ) return sendJson(response, 400);

    if (!transporter) return sendJson(response, 503);

    try {
      const receipt = await transporter.sendMail({
        from: { name: 'Kaleem Ullah Portfolio', address: mailbox },
        to: mailbox,
        replyTo: email,
        subject: `Portfolio inquiry: ${subject.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email}\n\n${message.trim()}`,
      });
      return sendJson(response, receipt.accepted.length > 0 ? 200 : 502, receipt.accepted.length > 0);
    } catch (error) {
      const code = error && typeof error === 'object' && 'code' in error ? error.code : 'SMTP_ERROR';
      console.error('Contact mail could not be sent.', code);
      return sendJson(response, 502);
    }
  };
}

export default createContactHandler(process.env.GMAIL_APP_PASSWORD);
