import { aboutPageContent } from "@/data/about";

export function CommitmentSection() {
  const { commitment } = aboutPageContent;

  return (
    <section
      aria-labelledby="commitment-heading"
      className="border-t border-[#CCB499]/60 bg-[#FAF6F1] py-10 font-sans text-navy-900 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <h2
          id="commitment-heading"
          className="text-center text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
        >
          {commitment.title}
        </h2>
        <div className="mt-6 space-y-5 text-base leading-7 text-navy-900/90 sm:text-lg sm:leading-8">
          {commitment.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
