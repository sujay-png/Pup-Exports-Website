import { ScrollDirectionImage } from "./ScrollDirectionImage";
import { aboutPageContent } from "@/data/about";

export function PremiumLeatherGiftsSection() {
  const { leatherGifts } = aboutPageContent;

  return (
    <section
      aria-labelledby="leather-gifts-heading"
      className="border-t border-[#CCB499]/60 bg-[#FAF6F1] py-10 font-sans text-navy-900 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-0">
        <h2
          id="leather-gifts-heading"
          className="mb-7 text-2xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-3xl lg:text-4xl"
        >
          {leatherGifts.title}
        </h2>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="space-y-5 text-base leading-7 text-navy-900/90 sm:leading-8">
            {leatherGifts.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <ScrollDirectionImage
            src={leatherGifts.image.src}
            alt={leatherGifts.image.alt}
            width={leatherGifts.image.width}
            height={leatherGifts.image.height}
            frameClassName="aspect-[1.4/1] w-full overflow-hidden rounded-md border border-[#CCB499] shadow-sm"
            imageClassName="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

