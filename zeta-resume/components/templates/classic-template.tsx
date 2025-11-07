import type { ReactNode } from "react";
import type { ResumeData } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ClassicTemplateProps {
  data: ResumeData;
  className?: string;
}

export function ClassicTemplate({ data, className }: ClassicTemplateProps) {
  return (
    <article
      className={cn(
        "flex h-full w-full flex-col rounded-2xl border border-zinc-200 bg-white shadow-lg",
        className
      )}
    >
      <header className="border-b border-zinc-100 bg-zinc-50 p-10 text-center">
        <h1 className="text-[32px] font-serif font-semibold tracking-tight text-zinc-900">
          {data.personal.fullName || "Full Name"}
        </h1>
        <p className="mt-1 text-sm uppercase tracking-[0.3em] text-zinc-400">
          {data.personal.headline || "Professional Headline"}
        </p>
        <p className="mt-4 text-sm text-zinc-500">
          {data.personal.summary ||
            "Brief career summary highlighting expertise and direction."}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-500">
          {data.personal.location && <span>{data.personal.location}</span>}
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.website && <span>{data.personal.website}</span>}
          {data.personal.linkedIn && <span>{data.personal.linkedIn}</span>}
        </div>
      </header>
      <div className="grid flex-1 grid-cols-3 gap-10 p-10">
        <main className="col-span-2 flex flex-col gap-10">
          <Section title="Professional Experience">
            {data.experience.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {item.role || "Role"}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                    {item.startDate} – {item.current ? "Present" : item.endDate}
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-600">
                  {item.company || "Company"}
                </p>
                <p className="text-sm text-zinc-500">{item.description}</p>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-600">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight || "Key achievement"}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
          <Section title="Select Projects">
            {data.projects.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {item.name || "Project"}
                  </h3>
                  {item.link && (
                    <span className="text-xs uppercase tracking-[0.25em] text-blue-600">
                      {item.link.replace(/^https?:\/\//, "")}
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-500">{item.description}</p>
                <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight || "Outcome"}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        </main>
        <aside className="flex flex-col gap-8">
          <Section title="Education">
            {data.education.map((item) => (
              <div key={item.id} className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-zinc-900">
                  {item.degree || "Degree"}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                  {item.school || "School"}
                </p>
                <span className="text-xs text-zinc-400">
                  {item.startDate} – {item.endDate}
                </span>
                <p className="text-xs text-zinc-500">{item.description}</p>
              </div>
            ))}
          </Section>
          <Section title="Skills">
            <div className="flex flex-col gap-4 text-sm text-zinc-600">
              {data.skills.map((group) => (
                <div key={group.id}>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                    {group.label || "Category"}
                  </h4>
                  <p className="mt-1 leading-relaxed">
                    {group.items.filter(Boolean).join(" · ") || "Add skills"}
                  </p>
                </div>
              ))}
            </div>
          </Section>
          {data.customSections.map((section) => (
            <Section key={section.id} title={section.title || "Custom"}>
              <ul className="space-y-1 text-sm text-zinc-600">
                {section.items.map((item, idx) => (
                  <li key={idx}>{item || "Detail"}</li>
                ))}
              </ul>
            </Section>
          ))}
        </aside>
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
        {title}
      </h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}
