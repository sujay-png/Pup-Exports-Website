import { aboutPageContent } from "@/data/about";

export default function WhoWeWorkWithSection() {
  const { clients } = aboutPageContent;

  return (
    <section
      aria-labelledby="who-we-work-with-heading"
      className="border-t border-[#CCB499]/60 bg-[#FFFEFA] py-10 font-sans text-navy-900 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <h2
          id="who-we-work-with-heading"
          className="text-center text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
        >
          {clients.title}
        </h2>
        <div className="mx-auto mt-8 max-w-5xl text-base leading-7 text-navy-900/90 sm:text-lg sm:leading-8">
          <p>{clients.introduction}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-navy-600">
            {clients.groups.map((group) => (
              <li key={group.title}>
                <strong className="font-bold text-navy-950">{group.title}</strong>{" "}
                {group.description}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
