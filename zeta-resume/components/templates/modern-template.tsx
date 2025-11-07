import type { ReactNode } from "react";
import type { ResumeData } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ModernTemplateProps {
  data: ResumeData;
  className?: string;
}

export function ModernTemplate({ data, className }: ModernTemplateProps) {
  return (
    <article
      className={cn(
        "grid h-full w-full grid-cols-12 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl",
        className
      )}
    >
      <header className="col-span-12 bg-zinc-900 p-8 text-white">
        <h1 className="text-3xl font-semibold tracking-tight">
          {data.personal.fullName || "Your Name"}
        </h1>
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-300">
          {data.personal.headline || "Role / Title"}
        </p>
        <p className="mt-4 max-w-3xl text-sm text-zinc-200">
          {data.personal.summary ||
            "Senior professional passionate about crafting delightful experiences."}
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-xs text-zinc-300">
          {data.personal.location && <span>{data.personal.location}</span>}
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.website && <span>{data.personal.website}</span>}
          {data.personal.linkedIn && <span>{data.personal.linkedIn}</span>}
        </div>
      </header>
      <section className="col-span-8 border-r border-zinc-100 p-8">
        <Section title="Experience">
          {data.experience.map((item) => (
            <div key={item.id} className="group flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-semibold text-zinc-900">
                  {item.role || "Role"}
                </h3>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
                  {item.startDate} — {item.current ? "Present" : item.endDate}
                </p>
              </div>
              <p className="text-sm font-medium text-zinc-600">
                {item.company || "Company"}
              </p>
              <p className="text-sm text-zinc-500">{item.description}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-600">
                {item.highlights.map((highlight, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {highlight || "Achievement highlight"}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
        <Section title="Projects">
          {data.projects.map((project) => (
            <div key={project.id} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-zinc-900">
                  {project.name || "Project"}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 hover:text-zinc-900"
                  >
                    {project.link.replace(/^https?:\/\//, "")}
                  </a>
                )}
              </div>
              <p className="text-sm text-zinc-500">{project.description}</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight || "Result"}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      </section>
      <aside className="col-span-4 flex h-full flex-col gap-8 bg-zinc-50 p-8">
        <Section title="Education">
          {data.education.map((item) => (
            <div key={item.id} className="flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-zinc-900">
                {item.degree || "Degree"}
              </h3>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500">
                {item.school || "School"}
              </p>
              <p className="text-xs text-zinc-400">
                {item.startDate} — {item.endDate}
              </p>
              <p className="text-xs text-zinc-500">{item.description}</p>
            </div>
          ))}
        </Section>
        <Section title="Skills">
          <div className="flex flex-col gap-4">
            {data.skills.map((group) => (
              <div key={group.id}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  {group.label || "Skill Group"}
                </p>
                <p className="mt-1 text-sm text-zinc-600">
                  {group.items.filter(Boolean).join(" • ") || "Add skills"}
                </p>
              </div>
            ))}
          </div>
        </Section>
        {data.customSections.map((section) => (
          <Section key={section.id} title={section.title || "Custom"}>
            <ul className="space-y-2 text-sm text-zinc-600">
              {section.items.map((item, idx) => (
                <li key={idx}>{item || "Detail"}</li>
              ))}
            </ul>
          </Section>
        ))}
      </aside>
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
      <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
        {title}
      </h2>
      <div className="flex flex-col gap-6 text-sm text-zinc-600">{children}</div>
    </section>
  );
}
