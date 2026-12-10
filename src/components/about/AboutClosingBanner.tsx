import { ScrollDirectionImage } from "./ScrollDirectionImage";
import Link from "next/link";
import { aboutPageContent } from "@/data/about";

export function AboutClosingBanner() {
  const { closing } = aboutPageContent;

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="relative isolate flex min-h-[340px] items-center overflow-hidden bg-[#FAF6F1] sm:min-h-[380px]"
    >
      <ScrollDirectionImage src={closing.image} alt="" fill sizes="100vw" frameClassName="absolute inset-0 -z-20" imageClassName="object-cover object-center" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FAF6F1]/95 via-[#FAF6F1]/80 to-[#FAF6F1]/10"
      />
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="max-w-2xl text-navy-900">
          <h2
            id="about-cta-heading"
            className="text-3xl font-extrabold uppercase leading-tight tracking-tight text-navy-950 sm:text-4xl lg:text-5xl"
          >
            {closing.title}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-7 sm:text-lg sm:leading-8">
            {closing.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <Link
            href={closing.buttonHref}
            className="mt-7 inline-flex items-center justify-center rounded-md bg-[#191e38] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#111528]"
          >
            {closing.buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}


