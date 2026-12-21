import SanityImage from "@/components/SanityImage";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const TestimonialsSection = ({
  section,
}: SectionProps<"testimonialsSection">) => {
  const testimonials = section.testimonials ?? [];
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        linkId={headingLinkId(section)}
      />
      <div
        className={`grid gap-6 md:grid-cols-2 ${testimonials.length > 2 ? "lg:grid-cols-3" : ""}`}
      >
        {testimonials.map(({ _key, quote, name, role, photo }) => (
          <figure
            className="flex flex-col gap-4 rounded-lg bg-muted p-6"
            key={_key}
          >
            <blockquote className="grow text-lg">“{quote}”</blockquote>
            <figcaption className="flex items-center gap-3">
              {photo?.asset ? (
                <SanityImage
                  alt=""
                  className="size-12 rounded-full object-cover"
                  height={48}
                  image={photo}
                  width={48}
                />
              ) : null}
              <div>
                <div className="font-semibold">{name}</div>
                {role ? (
                  <div className="text-muted-foreground text-sm">{role}</div>
                ) : null}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  );
};
export default TestimonialsSection;
