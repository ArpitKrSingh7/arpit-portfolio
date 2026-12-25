import type { ReactNode } from "react";

export default function Section({
  id,
  title,
  action,
  children,
}: {
  id?: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="max-w-5xl w-full mx-auto px-5 sm:px-6 py-12 sm:py-16 scroll-mt-16"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
