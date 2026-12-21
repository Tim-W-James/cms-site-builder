import type { ReactNode } from "react";
import SanityImage from "@/components/SanityImage";
import TagList, { type TagLink } from "@/components/TagList";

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
  after,
}: {
  title: ReactNode;
  meta?: ReactNode;
  tags?: TagLink[];
  image?: ArticleImage | null;
  children: ReactNode;
  /** Shown below the body, at the full width of the page. */
  after?: ReactNode;
}) => (
  <article className="pb-8">
    <header className="mx-auto w-full max-w-3xl px-4 pt-8">
      <h1 className="type-title text-balance">{title}</h1>
      {meta ? <p className="mt-3 text-muted-foreground">{meta}</p> : null}
      {tags && tags.length > 0 ? (
        <div className="mt-4">
          <TagList tags={tags} />
        </div>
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
    <div className="mx-auto mt-8 w-full max-w-3xl px-4 empty:hidden">
      {children}
    </div>
    {after ? (
      <div className="mt-8 [--narrow-margin:auto] empty:hidden">{after}</div>
    ) : null}
  </article>
);
export default Article;
