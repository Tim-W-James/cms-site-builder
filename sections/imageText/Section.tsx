import { stegaClean } from "next-sanity";
import ButtonGroup from "@/components/ButtonGroup";
import Prose from "@/components/portableText/Prose";
import SanityImage from "@/components/SanityImage";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const ImageTextSection = ({ section }: SectionProps<"imageTextSection">) => {
  const { heading, text, image, buttons, style } = section;
  const isImageRight = stegaClean(section.imagePosition) === "right";
  return (
    <SectionShell style={style}>
      <div className="grid items-center gap-10 md:grid-cols-2">
        {image?.asset ? (
          <SanityImage
            className={`h-auto w-full rounded-lg ${isImageRight ? "md:order-last" : ""}`}
            image={image}
            sizes="(min-width: 768px) 50vw, 100vw"
            width={800}
          />
        ) : null}
        <div>
          {heading ? <h2 className="font-bold text-3xl">{heading}</h2> : null}
          <Prose className="mt-4" value={text} />
          <ButtonGroup buttons={buttons} className="mt-6" />
        </div>
      </div>
    </SectionShell>
  );
};
export default ImageTextSection;
