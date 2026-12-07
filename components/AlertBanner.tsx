import { Container } from "react-bootstrap";

const AlertBanner = () => (
  <div className="border-bottom border-white bg-dark text-white">
    <Container>
      <div className="py-2 text-center">
        This page is a preview.{" "}
        {/* A plain anchor: the route handler sets cookies, so it must not be prefetched */}
        <a
          className="underline transition-colors duration-200 hover:text-cyan"
          href="/api/draft-mode/disable"
        >
          Exit preview mode
        </a>
      </div>
    </Container>
  </div>
);
export default AlertBanner;
