import { aboutPageContent } from "@/data/about";

export function AboutClosingTaglineSection() {
  return (
    <section className="border-t border-[#CCB499]/40 bg-[#FAF6F1] px-6 py-8 text-center font-sans sm:py-10">
      <p className="text-lg font-bold tracking-tight text-navy-950 sm:text-xl">
        {aboutPageContent.closing.tagline}
      </p>
    </section>
  );
}
