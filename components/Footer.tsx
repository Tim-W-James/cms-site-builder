import { cacheLife } from "next/cache";
import { Container } from "react-bootstrap";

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
    <footer className="mt-4 border-top bg-body-tertiary py-3">
      <Container className="small text-body-secondary">
        © {year} {siteTitle}
        {footerText ? ` · ${footerText}` : null}
      </Container>
    </footer>
  );
};
export default Footer;
