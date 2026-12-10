import { ScrollDirectionImage } from "./ScrollDirectionImage";
import { aboutPageContent } from "@/data/about";

export function WhyChooseSection() {
  const { whyChoose } = aboutPageContent;

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="border-t border-[#CCB499]/60 bg-[#FAF6F1] py-10 font-sans text-navy-900 sm:py-14"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:gap-12">
        <ScrollDirectionImage
          src={whyChoose.image.src}
          alt={whyChoose.image.alt}
          width={whyChoose.image.width}
          height={whyChoose.image.height}
          frameClassName="aspect-[1.4/1] w-full overflow-hidden rounded-md border border-[#CCB499] shadow-sm"
          imageClassName="h-full w-full object-cover"
        />
        <div>
          <h2
            id="why-choose-heading"
            className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
          >
            {whyChoose.title}
          </h2>
          <ul className="mt-6 list-disc space-y-5 pl-5 text-base leading-7 text-navy-900/90 marker:text-navy-600 sm:leading-8">
            {whyChoose.reasons.map((reason) => (
              <li key={reason.title}>
                <span className="font-bold text-navy-950">{reason.title}</span>{" "}
                {reason.description}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

