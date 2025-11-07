import type { ReactNode } from "react";
import type { ResumeData } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MinimalTemplateProps {
  data: ResumeData;
  className?: string;
}

export function MinimalTemplate({ data, className }: MinimalTemplateProps) {
  return (
    <article
      className={cn(
        "flex h-full w-full flex-col gap-8 rounded-2xl border border-dashed border-zinc-200 bg-white p-10",
        className
      )}
    >
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-light tracking-tight text-zinc-900">
          {data.personal.fullName || "Your Name"}
        </h1>
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
          {data.personal.headline || "Title"}
        </p>
        <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.website && <span>{data.personal.website}</span>}
        </div>
        <p className="mt-3 text-sm text-zinc-600">{data.personal.summary}</p>
      </header>

      <Section title="Experience">
        {data.experience.map((item) => (
          <div key={item.id} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-sm">
              <h3 className="font-medium text-zinc-800">
                {item.role || "Role"} · {item.company || "Company"}
              </h3>
              <span className="text-xs text-zinc-400">
                {item.startDate} – {item.current ? "Present" : item.endDate}
              </span>
            </div>
            <p className="text-xs text-zinc-500">{item.description}</p>
            <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-500">
              {item.highlights.map((highlight, idx) => (
                <li key={idx}>{highlight || "Achievement"}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <div className="grid gap-8 md:grid-cols-2">
        <Section title="Education">
          {data.education.map((item) => (
            <div key={item.id} className="flex flex-col gap-1 text-sm">
              <h3 className="font-medium text-zinc-800">{item.degree}</h3>
              <p className="text-xs text-zinc-500">
                {item.school} · {item.startDate} – {item.endDate}
              </p>
              <p className="text-xs text-zinc-500">{item.description}</p>
            </div>
          ))}
        </Section>
        <Section title="Skills">
          {data.skills.map((group) => (
            <div key={group.id} className="flex flex-col gap-1 text-sm">
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                {group.label || "Category"}
              </h3>
              <p className="text-xs text-zinc-500">
                {group.items.filter(Boolean).join(", ") || "Add skills"}
              </p>
            </div>
          ))}
        </Section>
      </div>

      <Section title="Projects">
        {data.projects.map((project) => (
          <div key={project.id} className="flex flex-col gap-1 text-sm">
            <h3 className="font-medium text-zinc-800">
              {project.name || "Project"}
            </h3>
            <p className="text-xs text-zinc-500">{project.description}</p>
            {project.link && (
              <p className="text-xs text-blue-600">{project.link}</p>
            )}
            <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-500">
              {project.highlights.map((highlight, idx) => (
                <li key={idx}>{highlight || "Outcome"}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      {data.customSections.map((section) => (
        <Section key={section.id} title={section.title || "Additional"}>
          <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600">
            {section.items.map((item, idx) => (
              <li key={idx}>{item || "Detail"}</li>
            ))}
          </ul>
        </Section>
      ))}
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
    <section className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold uppercase tracking-[0.4em] text-zinc-400">
        {title}
      </h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}
