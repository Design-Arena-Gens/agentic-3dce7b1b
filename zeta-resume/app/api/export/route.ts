import { NextResponse } from "next/server";
import chromium from "@sparticuz/chromium-min";
import puppeteer from "puppeteer-core";
import { resumeSchema } from "@/lib/schema";
import { renderResumeHtml } from "@/lib/pdf-renderer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = resumeSchema.parse(body.resume);

    const executablePath = await chromium.executablePath();
    const browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: executablePath || undefined,
      headless: true,
      defaultViewport: { width: 1280, height: 1800 },
    });

    const page = await browser.newPage();
    const html = renderResumeHtml(parsed);

    await page.setContent(html, { waitUntil: ["load", "domcontentloaded"] });
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "18mm", bottom: "18mm", left: "16mm", right: "16mm" },
    });
    await page.close();
    await browser.close();

    const pdfBinary = Buffer.from(pdfBuffer);

    return new Response(pdfBinary, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=resume.pdf",
      },
    });
  } catch (error) {
    console.error("PDF generation error", error);
    return NextResponse.json({ error: "Failed to generate PDF" }, { status: 500 });
  }
}
