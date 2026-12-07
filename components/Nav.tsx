"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useId } from "react";
import { Container, Navbar, NavDropdown } from "react-bootstrap";
import Nav from "react-bootstrap/Nav";
import type { Routes } from "@/lib/sanity/queries";

const toHref = (path: string | null | undefined) => `/${path ?? ""}`;

const Navigation = ({
  routes,
  brand,
}: {
  routes: Routes;
  /** Rendered as the home link, e.g. the site logo or title. */
  brand: ReactNode;
}) => {
  const pathname = usePathname();
  const collapseId = useId();
  const currentPage = (href: string) =>
    pathname === href ? ("page" as const) : undefined;

  return (
    <Navbar
      aria-label="Main"
      className="border-bottom"
      collapseOnSelect
      expand="lg"
    >
      <Container>
        <Navbar.Brand as={Link} href="/">
          {brand}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls={collapseId} />
        <Navbar.Collapse id={collapseId}>
          <Nav as="ul" className="ms-auto">
            <Nav.Item as="li">
              <Nav.Link
                active={pathname === "/"}
                aria-current={currentPage("/")}
                as={Link}
                href="/"
              >
                Home
              </Nav.Link>
            </Nav.Item>
            {routes.items?.map((item) => {
              const title = item.title ?? "Untitled";
              const [firstRoute, ...otherRoutes] = item.routes ?? [];

              if (!firstRoute) {
                return (
                  <Nav.Item as="li" key={item._key}>
                    <Nav.Link as={Link} href="/">
                      {title}
                    </Nav.Link>
                  </Nav.Item>
                );
              }

              if (otherRoutes.length === 0) {
                const href = toHref(firstRoute.path);
                return (
                  <Nav.Item as="li" key={item._key}>
                    <Nav.Link
                      active={pathname === href}
                      aria-current={currentPage(href)}
                      as={Link}
                      href={href}
                    >
                      {title}
                    </Nav.Link>
                  </Nav.Item>
                );
              }

              const subRoutes = [firstRoute, ...otherRoutes];
              return (
                <NavDropdown
                  active={subRoutes.some(
                    (route) => pathname === toHref(route.path),
                  )}
                  as="li"
                  key={item._key}
                  title={title}
                >
                  {subRoutes.map((route) => {
                    const href = toHref(route.path);
                    return (
                      <NavDropdown.Item
                        active={pathname === href}
                        aria-current={currentPage(href)}
                        as={Link}
                        href={href}
                        key={route._key}
                      >
                        {route.title ?? "Untitled"}
                      </NavDropdown.Item>
                    );
                  })}
                </NavDropdown>
              );
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
export default Navigation;
