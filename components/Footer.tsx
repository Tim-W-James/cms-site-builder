import { cacheLife } from "next/cache";

// biome-ignore lint/suspicious/useAwait: "use cache" functions must be async
const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

const Footer = async ({
  siteTitle,
  footerText,
}: {
  siteTitle: string;
  footerText?: string | null;
}) => {
  const year = await getCurrentYear();
  return (
    <footer className="mt-8 border-t bg-muted py-4">
      <div className="site-container text-muted-foreground text-sm">
        © {year} {siteTitle}
        {footerText ? ` · ${footerText}` : null}
      </div>
    </footer>
  );
};
export default Footer;
