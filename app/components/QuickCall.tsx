import { personal, socialLinks } from "../lib/data";

export default function QuickCall() {
  return (
    <section
      id="contact"
      className="max-w-5xl w-full mx-auto px-5 sm:px-6 py-12 sm:py-16 scroll-mt-16"
    >
      <div className="rounded-2xl bg-cyan-300 px-6 py-10 sm:px-12 sm:py-14 text-[#06222a]">
        <h2 className="max-w-xl text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
          Have something to build? Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed">
          Send me an email or a DM on X. I usually respond within a day, and if
          you&apos;re in Chennai, let&apos;s grab a coffee.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${personal.email}`}
            className="max-w-full rounded-lg bg-[#06222a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0c3642] focus-visible:outline-[#06222a] [overflow-wrap:anywhere]"
          >
            {personal.email}
          </a>
          <a
            href={socialLinks.x}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[#06222a]/40 px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#06222a]/10 focus-visible:outline-[#06222a]"
          >
            Message on X
          </a>
        </div>
      </div>
    </section>
  );
}
