import type { ReactNode } from "react";
import { PageHeader } from "@/components/common/PageHeader";

interface LegalSectionLink {
  id: string;
  title: string;
}

interface LegalDocumentLayoutProps {
  title: string;
  description: string;
  sections: LegalSectionLink[];
  children: ReactNode;
}

export function LegalDocumentLayout({
  title,
  description,
  sections,
  children,
}: LegalDocumentLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 py-6 md:px-8 md:py-10 lg:px-0 lg:py-14 native:pt-4">
      <PageHeader title={title} description={description} backTo="/" className="mb-6 md:mb-8" />

      <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        <aside className="rounded-card border border-grey3 bg-bg p-4 lg:sticky lg:top-24">
          <p className="px-2 pb-3 font-bold text-[14px] text-grey9">목차</p>
          <nav aria-label={title + " 목차"}>
            <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={"#" + section.id}
                    className="flex min-h-11 items-center gap-2 rounded-tag px-2 py-2 font-medium leading-5 text-[13px] text-grey7 transition-colors hover:bg-grey1 hover:text-grey9"
                  >
                    <span className="w-5 shrink-0 text-right text-grey5">{index + 1}</span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 space-y-12 pb-8">{children}</article>
      </div>
    </div>
  );
}

interface LegalSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function LegalSection({ id, title, children }: LegalSectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="border-b border-grey3 pb-4 font-bold text-[20px] text-grey9 md:text-[22px]">
        {title}
      </h2>
      <div className="mt-5 space-y-4 font-regular leading-7 text-[14px] text-grey7 md:text-[15px]">
        {children}
      </div>
    </section>
  );
}
