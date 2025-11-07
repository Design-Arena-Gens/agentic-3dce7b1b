"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Palette } from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { templateMap, templateRegistry } from "@/components/templates/registry";
import { DownloadPdfButton } from "@/components/download-button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ResumePreview() {
  const data = useResumeStore((state) => state.data);
  const setTemplate = useResumeStore((state) => state.setTemplate);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const TemplateComponent = useMemo(
    () => templateMap[data.template]?.component,
    [data.template]
  );

  return (
    <div className="flex h-full flex-col gap-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">Live Preview</h2>
            <p className="text-sm text-zinc-500">
              Toggle templates and export polished PDFs instantly.
            </p>
          </div>
          <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Palette className="h-4 w-4" /> Change template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[80vh] overflow-y-auto">
              <DialogTitle>Select your visual style</DialogTitle>
              <div className="grid gap-6 py-4 md:grid-cols-2">
                {templateRegistry.map((template) => {
                  const ActiveComponent = template.component;
                  const active = template.id === data.template;
                  return (
                    <button
                      key={template.id}
                      type="button"
                      onClick={() => {
                        setTemplate(template.id);
                        setGalleryOpen(false);
                      }}
                      className={cn(
                        "group flex flex-col gap-3 rounded-2xl border border-zinc-200 p-3 text-left transition hover:border-zinc-900 hover:shadow-lg",
                        active && "border-zinc-900 shadow-lg"
                      )}
                    >
                      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-white">
                        <div className="pointer-events-none scale-[0.45] origin-top-left">
                          <ActiveComponent data={data} />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <p className="text-sm font-semibold text-zinc-900">
                          {template.name}
                        </p>
                        <p className="text-xs text-zinc-500">{template.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <DownloadPdfButton />
      </header>

      <div className="relative flex-1 overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-50 via-white to-zinc-100 p-10 shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.04),_transparent_50%)]" />
        <div className="relative flex h-full items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={data.template}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="h-full w-full max-w-[800px]"
            >
              <div className="aspect-[1/1.414] h-full w-full overflow-hidden bg-white">
                {TemplateComponent ? (
                  <TemplateComponent data={data} className="h-full" />
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
