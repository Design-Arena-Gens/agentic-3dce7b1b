import type { ReactElement } from "react";
import type { ResumeTemplateId, ResumeData } from "@/lib/types";
import { ClassicTemplate } from "./classic-template";
import { ModernTemplate } from "./modern-template";
import { MinimalTemplate } from "./minimal-template";

export interface TemplateMeta {
  id: ResumeTemplateId;
  name: string;
  description: string;
  accent: string;
  component: (props: { data: ResumeData; className?: string }) => ReactElement;
}

export const templateRegistry: TemplateMeta[] = [
  {
    id: "modern",
    name: "Orbit",
    description: "Bold header, split layout, excellent for product & design roles.",
    accent: "from-emerald-500/20 via-sky-500/20 to-indigo-500/10",
    component: ModernTemplate,
  },
  {
    id: "classic",
    name: "Lumen",
    description: "Formal serif heading with structured sidebar for seasoned leaders.",
    accent: "from-zinc-200 via-zinc-100 to-zinc-50",
    component: ClassicTemplate,
  },
  {
    id: "minimal",
    name: "Outline",
    description: "Focused single-column layout perfect for concise storytelling.",
    accent: "from-blue-500/10 via-purple-500/10 to-pink-500/10",
    component: MinimalTemplate,
  },
];

export const templateMap: Record<ResumeTemplateId, TemplateMeta> = templateRegistry.reduce(
  (acc, template) => ({ ...acc, [template.id]: template }),
  {} as Record<ResumeTemplateId, TemplateMeta>
);
