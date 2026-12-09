import type { ReactNode } from "react";
import SanityImage from "@/components/SanityImage";

type ArticleImage = Parameters<typeof SanityImage>[0]["image"] & {
  asset?: unknown;
};

/** The layout of a blog post or project: heading, details, cover and body. */
const Article = ({
  title,
  meta,
  tags,
  image,
  children,
}: {
  title: ReactNode;
  meta?: ReactNode;
  tags?: string[] | null;
  image?: ArticleImage | null;
  children: ReactNode;
}) => (
  <article className="pb-8">
    <header className="mx-auto w-full max-w-3xl px-4 pt-8">
      <h1 className="text-balance font-bold text-4xl">{title}</h1>
      {meta ? <p className="mt-3 text-muted-foreground">{meta}</p> : null}
      {tags && tags.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li className="rounded-full bg-muted px-3 py-1 text-sm" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </header>
    {image?.asset ? (
      <div className="mx-auto mt-8 w-full max-w-5xl px-4">
        <SanityImage
          className="h-auto w-full rounded-lg"
          image={image}
          preload
          sizes="(min-width: 1024px) 64rem, 100vw"
          width={1280}
        />
      </div>
    ) : null}
    <div className="mx-auto mt-8 w-full max-w-3xl px-4">{children}</div>
  </article>
);
export default Article;
