import { ScrollDirectionImage } from "./ScrollDirectionImage";
import { aboutPageContent } from "@/data/about";

export function OurStorySection() {
  const { story } = aboutPageContent;

  return (
    <section
      aria-labelledby="our-story-heading"
      className="relative overflow-hidden border-t border-[#CCB499]/60 bg-[#FAF6F1] py-10 font-sans text-navy-900 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#CCB499]/30 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-10 px-6 sm:px-10 lg:grid-cols-[1fr_0.95fr] lg:gap-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-navy-800">
            {story.eyebrow}
          </p>
          <h2
            id="our-story-heading"
            className="text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
          >
            {story.title}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-7 text-navy-900/90 sm:text-lg sm:leading-8">
            {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-2xl lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 h-full w-full rounded-md border border-[#CCB499]"
          />
          <ScrollDirectionImage
            src={story.image.src}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            frameClassName="relative aspect-[1.14/1] w-full overflow-hidden rounded-md border border-[#CCB499] shadow-sm"
            imageClassName="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

