const AlertBanner = () => (
  <div className="bg-foreground py-2 text-center text-background text-sm">
    <div className="site-container">
      This page is a preview.{" "}
      {/* A plain anchor: the route handler sets cookies, so it must not be prefetched */}
      <a
        className="underline outline-background"
        href="/api/draft-mode/disable"
      >
        Exit preview mode
      </a>
    </div>
  </div>
);
export default AlertBanner;
