import { Reveal } from "./reveal";

export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Reveal className="grid items-end gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <h2 className="h-section">{title}</h2>
      <p className="max-w-[34rem] text-lg leading-relaxed text-muted lg:justify-self-end">
        {description}
      </p>
    </Reveal>
  );
}
