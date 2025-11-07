import type { ReactNode } from "react";
import { Sparkles, FileText, LayoutTemplate } from "lucide-react";
import { ResumePreview } from "@/components/resume-preview";
import { ResumeEditor } from "@/components/builder/resume-editor";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 text-zinc-900">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-12 lg:px-12">
        <Header />
        <main className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <ResumePreview />
          <ResumeEditor />
        </main>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500 shadow-sm">
        <Sparkles className="h-3 w-3" /> Zeta Resume
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          Craft polished resumes with a purpose-built visual builder.
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600">
          Choose from three artfully designed templates, tailor content with a
          structured editor, and export production-ready PDFs in seconds.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Feature icon={<LayoutTemplate className="h-4 w-4" />} title="Template Playground" description="Switch instantly between modern, classic, and minimal designs." />
        <Feature icon={<FileText className="h-4 w-4" />} title="Live Editing" description="Every change is reflected immediately in the preview canvas." />
        <Feature icon={<Sparkles className="h-4 w-4" />} title="PDF Ready" description="Generate crisp PDFs optimized for hiring managers and ATS." />
      </div>
    </header>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white/80 p-4 shadow-sm backdrop-blur">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-white">
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-zinc-900">{title}</p>
        <p className="text-sm text-zinc-500">{description}</p>
      </div>
    </div>
  );
}
