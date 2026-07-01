"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mainNavigation } from "@/content/navigation";
import { siteConfig } from "@/config/site.config";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button, Card } from "@/components/ui";
import { MobileMenu } from "./mobile-menu"
import type { NavItem } from "@/types";
import { ProductsMegaMenu } from "./product-manu";
import { ServicesMegaMenu } from "./service-manu";
import { CompanyMegaMenu } from "./company-menu";
import { EngagementMegaMenu } from "./engagement- menu";

function MegaMenuShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Card
      className="
      lg:h-[515px]
         w-[85vw]
       max-w-[1100px]
      overflow-hidden
      rounded-2xl
      bg-gradient-to-t
      from-background/90
      to-background
      shadow-2xl
      top-full
    "
    >
      {children}
    </Card>
  );
}

function renderMenu(item: NavItem, onClose?: () => void) {
  switch (item.label) {
    case "Products":
      return (
        <ProductsMegaMenu
          products={item.children ?? []}
          onClose={onClose}
        />
      );

    case "Services":
      return (
        <ServicesMegaMenu
          services={item.children ?? []}
          onClose={onClose}
        />
      );

    case "Company":
      return (
        <CompanyMegaMenu
          company={item.children ?? []}
          onClose={onClose}
        />
      );

    case "Engagement Models":
      return (
        <EngagementMegaMenu
          models={item.children ?? []}
          onClose={onClose}
        />
      );

    default:
      return null;
  }
}

type NavDropdownProps = {
  item: NavItem;
  activeMenu: string | null;
  setActiveMenu: React.Dispatch<
    React.SetStateAction<string | null>
  >;
};

function NavDropdown({
  item,
  activeMenu,
  setActiveMenu,
}: NavDropdownProps) {
  if (!item.children?.length) {
    return (
      <Link
        href={item.href}
        className="text-sm font-medium hover:text-accent"
      >
        {item.label}
      </Link>
    );
  }

  function handleClick() {
    if (activeMenu === item.label) {
      setActiveMenu(null);
    } else {
      setActiveMenu(item.label);
    }
  }

  return (
    <button
  onClick={handleClick}
     className="group relative flex items-center gap-1 py-2 text-sm font-medium cursor-pointer"
    >
      <span>{item.label}</span>

      <svg
        className={cn(
          "h-4 w-4 transition-transform duration-300",
          activeMenu === item.label && "rotate-180"
        )}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>

      <span
        className={cn(
          "absolute bottom-0 left-0 h-0.5 w-full origin-left bg-accent transition-transform duration-300",
          activeMenu === item.label
            ? "scale-x-100"
            : "scale-x-0 group-hover:scale-x-100"
        )}
      />
    </button>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] =
    useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const activeItem = mainNavigation.find(
    (item) => item.label === activeMenu
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-dark-border bg-background shadow-lg backdrop-blur-md"
          : "bg-background"
      )}
    >
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Logo */}

        <Link
          href={ROUTES.home}
          className="text-xl font-bold"
        >
          <img
            src={siteConfig.logo}
            alt={siteConfig.name}
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}

        <div
          ref={menuRef}
          className="relative hidden md:block"
        >
          <nav className="flex items-center gap-8">
            {mainNavigation.map((item) => (
              <NavDropdown
                key={item.label}
                item={item}
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
              />
            ))}
          </nav>

          {activeItem && (
            <div
              className="
                absolute
                left-1/2
                top-full
                z-50
                pt-4
                -translate-x-1/2
              "
            >
              <MegaMenuShell>
                {renderMenu(activeItem, () =>
                  setActiveMenu(null)
                )}
              </MegaMenuShell>
            </div>
          )}
        </div>

        {/* Right Button */}

        <div className="flex items-center gap-3">
          <Button
            href={ROUTES.contact}
            size="sm"
            className="group hidden sm:inline-flex"
          >
            Let's Talk

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-1 h-5 w-5 transition-transform duration-300 group-hover:rotate-45"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
              />

              <path d="M9 15L15 9" />

              <path d="M9 9h6v6" />
            </svg>
          </Button>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

