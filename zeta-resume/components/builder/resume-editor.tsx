"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { useResumeStore } from "@/lib/store";
import type { ResumeSectionKey } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const SECTION_TABS: { key: ResumeSectionKey; label: string }[] = [
  { key: "personal", label: "Personal" },
  { key: "experience", label: "Experience" },
  { key: "projects", label: "Projects" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "custom", label: "Custom" },
];

export function ResumeEditor() {
  const data = useResumeStore((state) => state.data);
  const actions = useResumeStore();

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
      <header className="flex flex-col gap-1 border-b border-zinc-100 p-6">
        <h2 className="text-lg font-semibold text-zinc-900">Resume Builder</h2>
        <p className="text-sm text-zinc-500">
          Update your content in structured sections. Changes sync instantly to the
          preview.
        </p>
      </header>
      <Tabs defaultValue="personal" className="flex h-full flex-col">
        <div className="border-b border-zinc-100 p-4">
          <TabsList className="flex w-full gap-2 overflow-x-auto">
            {SECTION_TABS.map((section) => (
              <TabsTrigger key={section.key} value={section.key} className="flex-1 min-w-[120px]">
                {section.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <ScrollArea className="h-full">
          <div className="flex flex-1 flex-col gap-8 p-6">
            <TabsContent value="personal" forceMount>
              <SectionCard title="Personal Information" description="Set your profile essentials shown at the top of your resume.">
                <div className="grid gap-4">
                  <Field label="Full name">
                    <Input
                      value={data.personal.fullName}
                      onChange={(event) => actions.setPersonal({ fullName: event.target.value })}
                    />
                  </Field>
                  <Field label="Headline">
                    <Input
                      value={data.personal.headline}
                      onChange={(event) => actions.setPersonal({ headline: event.target.value })}
                    />
                  </Field>
                  <Field label="Summary">
                    <Textarea
                      rows={4}
                      value={data.personal.summary}
                      onChange={(event) => actions.setPersonal({ summary: event.target.value })}
                    />
                  </Field>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field label="Location">
                      <Input
                        value={data.personal.location}
                        onChange={(event) => actions.setPersonal({ location: event.target.value })}
                      />
                    </Field>
                    <Field label="Email">
                      <Input
                        value={data.personal.email}
                        onChange={(event) => actions.setPersonal({ email: event.target.value })}
                      />
                    </Field>
                    <Field label="Phone">
                      <Input
                        value={data.personal.phone}
                        onChange={(event) => actions.setPersonal({ phone: event.target.value })}
                      />
                    </Field>
                    <Field label="Website">
                      <Input
                        value={data.personal.website}
                        onChange={(event) => actions.setPersonal({ website: event.target.value })}
                      />
                    </Field>
                    <Field label="LinkedIn">
                      <Input
                        value={data.personal.linkedIn}
                        onChange={(event) => actions.setPersonal({ linkedIn: event.target.value })}
                      />
                    </Field>
                  </div>
                </div>
              </SectionCard>
            </TabsContent>

            <TabsContent value="experience" forceMount>
              <SectionCard
                title="Experience"
                description="Document your roles, responsibilities, and impact."
                actionButton={
                  <Button variant="outline" size="sm" onClick={actions.addExperience}>
                    <Plus className="mr-2 h-4 w-4" /> Add role
                  </Button>
                }
              >
                <AnimatePresence initial={false}>
                  {data.experience.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="rounded-xl border border-zinc-200 p-4 shadow-sm"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
                          <Field label="Role" className="flex-1">
                            <Input
                              value={item.role}
                              onChange={(event) =>
                                actions.updateExperience(item.id, { role: event.target.value })
                              }
                            />
                          </Field>
                          <Field label="Company" className="flex-1">
                            <Input
                              value={item.company}
                              onChange={(event) =>
                                actions.updateExperience(item.id, { company: event.target.value })
                              }
                            />
                          </Field>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                          <Field label="Start">
                            <Input
                              value={item.startDate}
                              onChange={(event) =>
                                actions.updateExperience(item.id, { startDate: event.target.value })
                              }
                            />
                          </Field>
                          <Field label="End">
                            <Input
                              value={item.endDate}
                              onChange={(event) =>
                                actions.updateExperience(item.id, { endDate: event.target.value })
                              }
                            />
                          </Field>
                          <Field label="Currently here?">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                className="h-4 w-4 rounded border border-zinc-300"
                                checked={item.current}
                                onChange={(event) =>
                                  actions.updateExperience(item.id, { current: event.target.checked })
                                }
                              />
                              <span className="text-sm text-zinc-500">Still in this role</span>
                            </div>
                          </Field>
                        </div>
                        <Field label="Summary">
                          <Textarea
                            rows={3}
                            value={item.description}
                            onChange={(event) =>
                              actions.updateExperience(item.id, { description: event.target.value })
                            }
                          />
                        </Field>
                        <div className="flex flex-col gap-2">
                          <Label className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                            Highlights
                          </Label>
                          <div className="flex flex-col gap-2">
                            {item.highlights.map((highlight, index) => (
                              <div key={`${item.id}-${index}`} className="flex items-center gap-2">
                                <Textarea
                                  rows={2}
                                  value={highlight}
                                  onChange={(event) =>
                                    actions.updateExperienceHighlight(
                                      item.id,
                                      index,
                                      event.target.value
                                    )
                                  }
                                />
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => actions.removeExperienceHighlight(item.id, index)}
                                  className="text-zinc-400 hover:text-red-500"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => actions.addExperienceHighlight(item.id)}
                            className="self-start"
                          >
                            <Plus className="mr-2 h-4 w-4" /> Add bullet
                          </Button>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => actions.removeExperience(item.id)}
                            className="text-red-500 hover:bg-red-50"
                          >
                            Remove role
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </SectionCard>
            </TabsContent>

            <TabsContent value="projects" forceMount>
              <SectionCard
                title="Projects"
                description="Highlight side projects or case studies."
                actionButton={
                  <Button variant="outline" size="sm" onClick={actions.addProject}>
                    <Plus className="mr-2 h-4 w-4" /> Add project
                  </Button>
                }
              >
                <AnimatePresence initial={false}>
                  {data.projects.map((project) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="rounded-xl border border-zinc-200 p-4 shadow-sm"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <Field label="Project name">
                            <Input
                              value={project.name}
                              onChange={(event) =>
                                actions.updateProject(project.id, { name: event.target.value })
                              }
                            />
                          </Field>
                          <Field label="Link">
                            <Input
                              value={project.link}
                              onChange={(event) =>
                                actions.updateProject(project.id, { link: event.target.value })
                              }
                            />
                          </Field>
                        </div>
                        <Field label="Description">
                          <Textarea
                            rows={3}
                            value={project.description}
                            onChange={(event) =>
                              actions.updateProject(project.id, { description: event.target.value })
                            }
                          />
                        </Field>
                        <div className="flex flex-col gap-2">
                          <Label className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                            Highlights
                          </Label>
                          {project.highlights.map((highlight, index) => (
                            <div key={`${project.id}-${index}`} className="flex items-center gap-2">
                              <Textarea
                                rows={2}
                                value={highlight}
                                onChange={(event) =>
                                  actions.updateProjectHighlight(
                                    project.id,
                                    index,
                                    event.target.value
                                  )
                                }
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => actions.removeProjectHighlight(project.id, index)}
                                className="text-zinc-400 hover:text-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => actions.addProjectHighlight(project.id)}
                            className="self-start"
                          >
                            <Plus className="mr-2 h-4 w-4" /> Add bullet
                          </Button>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => actions.removeProject(project.id)}
                            className="text-red-500 hover:bg-red-50"
                          >
                            Remove project
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </SectionCard>
            </TabsContent>

            <TabsContent value="education" forceMount>
              <SectionCard
                title="Education"
                description="Degrees, certifications, and continued learning."
                actionButton={
                  <Button variant="outline" size="sm" onClick={actions.addEducation}>
                    <Plus className="mr-2 h-4 w-4" /> Add entry
                  </Button>
                }
              >
                <AnimatePresence initial={false}>
                  {data.education.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="rounded-xl border border-zinc-200 p-4 shadow-sm"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <Field label="Degree">
                            <Input
                              value={item.degree}
                              onChange={(event) =>
                                actions.updateEducation(item.id, { degree: event.target.value })
                              }
                            />
                          </Field>
                          <Field label="School">
                            <Input
                              value={item.school}
                              onChange={(event) =>
                                actions.updateEducation(item.id, { school: event.target.value })
                              }
                            />
                          </Field>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <Field label="Start">
                            <Input
                              value={item.startDate}
                              onChange={(event) =>
                                actions.updateEducation(item.id, { startDate: event.target.value })
                              }
                            />
                          </Field>
                          <Field label="End">
                            <Input
                              value={item.endDate}
                              onChange={(event) =>
                                actions.updateEducation(item.id, { endDate: event.target.value })
                              }
                            />
                          </Field>
                        </div>
                        <Field label="Notes">
                          <Textarea
                            rows={2}
                            value={item.description}
                            onChange={(event) =>
                              actions.updateEducation(item.id, { description: event.target.value })
                            }
                          />
                        </Field>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => actions.removeEducation(item.id)}
                            className="text-red-500 hover:bg-red-50"
                          >
                            Remove entry
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </SectionCard>
            </TabsContent>

            <TabsContent value="skills" forceMount>
              <SectionCard
                title="Skills"
                description="Organize skills by grouping related capabilities."
                actionButton={
                  <Button variant="outline" size="sm" onClick={actions.addSkillGroup}>
                    <Plus className="mr-2 h-4 w-4" /> Add group
                  </Button>
                }
              >
                <AnimatePresence initial={false}>
                  {data.skills.map((group) => (
                    <motion.div
                      key={group.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="rounded-xl border border-zinc-200 p-4 shadow-sm"
                    >
                      <div className="flex flex-col gap-4">
                        <Field label="Group name">
                          <Input
                            value={group.label}
                            onChange={(event) =>
                              actions.updateSkillGroup(group.id, { label: event.target.value })
                            }
                          />
                        </Field>
                        <div className="flex flex-col gap-2">
                          <Label className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                            Items
                          </Label>
                          {group.items.map((skill, index) => (
                            <div key={`${group.id}-${index}`} className="flex items-center gap-2">
                              <Input
                                value={skill}
                                onChange={(event) =>
                                  actions.updateSkillItem(group.id, index, event.target.value)
                                }
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => actions.removeSkillItem(group.id, index)}
                                className="text-zinc-400 hover:text-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => actions.addSkillItem(group.id)}
                            className="self-start"
                          >
                            <Plus className="mr-2 h-4 w-4" /> Add skill
                          </Button>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => actions.removeSkillGroup(group.id)}
                            className="text-red-500 hover:bg-red-50"
                          >
                            Remove group
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </SectionCard>
            </TabsContent>

            <TabsContent value="custom" forceMount>
              <SectionCard
                title="Custom Sections"
                description="Add any additional sections such as awards or volunteering."
                actionButton={
                  <Button variant="outline" size="sm" onClick={actions.addCustomSection}>
                    <Plus className="mr-2 h-4 w-4" /> Add section
                  </Button>
                }
              >
                <AnimatePresence initial={false}>
                  {data.customSections.map((section) => (
                    <motion.div
                      key={section.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="rounded-xl border border-zinc-200 p-4 shadow-sm"
                    >
                      <div className="flex flex-col gap-4">
                        <Field label="Section title">
                          <Input
                            value={section.title}
                            onChange={(event) =>
                              actions.updateCustomSection(section.id, {
                                title: event.target.value,
                              })
                            }
                          />
                        </Field>
                        <div className="flex flex-col gap-2">
                          <Label className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                            Entries
                          </Label>
                          {section.items.map((item, index) => (
                            <div key={`${section.id}-${index}`} className="flex items-center gap-2">
                              <Input
                                value={item}
                                onChange={(event) =>
                                  actions.updateCustomItem(
                                    section.id,
                                    index,
                                    event.target.value
                                  )
                                }
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => actions.removeCustomItem(section.id, index)}
                                className="text-zinc-400 hover:text-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => actions.addCustomItem(section.id)}
                            className="self-start"
                          >
                            <Plus className="mr-2 h-4 w-4" /> Add entry
                          </Button>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => actions.removeCustomSection(section.id)}
                            className="text-red-500 hover:bg-red-50"
                          >
                            Remove section
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </SectionCard>
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
      <footer className="flex items-center justify-between border-t border-zinc-100 px-6 py-4">
        <div className="text-xs text-zinc-400">
          Resume data is stored in memory. Export to PDF to download locally.
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={actions.reset}>
            Reset to demo data
          </Button>
        </div>
      </footer>
    </div>
  );
}

function SectionCard({
  title,
  description,
  children,
  actionButton,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  actionButton?: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-800">{title}</h3>
          {description && <p className="text-xs text-zinc-500">{description}</p>}
        </div>
        {actionButton}
      </header>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Label className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
        {label}
      </Label>
      {children}
    </div>
  );
}
