import { readFile } from "node:fs/promises";
import path from "node:path";

import { site } from "@/data/content";
import { requestCv } from "@/lib/cv";

export async function POST(request) {
  const input = await request.json().catch(() => null);
  const pdf = await readFile(path.join(process.cwd(), "private", "Raghav-Gupta-Resume.pdf"));
  const { status, error } = await requestCv(input, {
    apiKey: process.env.RESEND_API_KEY,
    ownerEmail: site.email,
    ownerPhone: site.phone,
    pdf,
  });
  return Response.json(error ? { error } : { ok: true }, { status });
}
