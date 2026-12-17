"use client";

import { withBase } from "@/lib/utils";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, X, Menu } from "lucide-react";
import PhoneCallIcon from "@/assets/svg/phone-call-icon.svg";
import AlliedBlackLogo from "@/assets/images/shared/anaya-logo.svg";
import { buildNavbarConfig, type NavItem } from "./navbar-config";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [openDropdowns, setOpenDropdowns] = useState<
    Record<string, boolean>
  >({});

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 20);
    onS();
    window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, []);

  const [navbarConfig, setNavbarConfig] = useState<NavItem[]>([]);

  const router = useRouter();
  const pathname = usePathname();

  const isActive = (href?: string) => {
    if (!href || href === "#") return false;

    return pathname === href || pathname.startsWith(href + "/");
  };

  const isChildActive = (children?: NavItem[]) =>
    children?.some((child) => isActive(child.href)) ?? false;

  const onClickReferNow = () => {
    const mode = process.env.NEXT_PUBLIC_REFER_MODE;
    const url = process.env.NEXT_PUBLIC_REFER_URL;

    if (mode === "redirect" && url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    router.push("/refer-now");
  };

  const openDropdown = (label: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: true,
    }));
  };

  const closeDropdown = (label: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: false,
    }));
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const toggleMobileDropdown = (label: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  /*
   * ---------------------------------------------------------
   * NAVIGATION ADJUSTMENTS
   * ---------------------------------------------------------
   *
   * These changes only affect what appears in the navigation.
   * They do NOT delete program pages or change their URLs.
   *
   * - Hide Team
   * - Hide completed School Holiday Programs
   * - Rename December Holiday Group Programs in the menu to
   *   Christmas Group Programs
   */

  const adjustNavigation = (
    navItems: NavItem[]
  ): NavItem[] =>
    navItems
      .filter((item) => {
        const label = item.label
          .trim()
          .toLowerCase();

        const href =
          item.href?.replace(/\/+$/, "") || "";

        // Temporarily hide Team
        if (
          label === "team" ||
          href === "/team"
        ) {
          return false;
        }

        // Hide completed School Holiday Programs
        // from navigation only.
        if (
          label === "school holiday programs"
        ) {
          return false;
        }

        return true;
      })
      .map((item) => {
        let updatedLabel = item.label;

        // Rename the December program in navigation only.
        // The existing URL remains unchanged.
        if (
          item.label.trim().toLowerCase() ===
          "december holiday group programs"
        ) {
          updatedLabel =
            "Christmas Group Programs";
        }

        return {
          ...item,
          label: updatedLabel,

          ...(item.children
            ? {
                children: adjustNavigation(
                  item.children
                ),
              }
            : {}),
        };
      });

  /*
   * ---------------------------------------------------------
   * LOAD NAVIGATION
   * ---------------------------------------------------------
   */

  useEffect(() => {
    buildNavbarConfig().then((items) => {
      setNavbarConfig(
        adjustNavigation(items)
      );
    });
  }, []);

  /*
   * ---------------------------------------------------------
   * MOBILE MENU SCROLL CONTROL
   * ---------------------------------------------------------
   */

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  /*
   * ---------------------------------------------------------
   * MOBILE NAVIGATION ITEM
   * ---------------------------------------------------------
   */

  const renderMobileNavItem = (
    item: NavItem
  ) => {
    const hasChildren =
      item.children &&
      item.children.length > 0;

    const hasHref =
      item.href &&
      item.href !== "#";

    const isOpen =
      openDropdowns[item.label] ||
      false;

    if (hasChildren) {
      return (
        <div
          key={item.label}
          className="border-b border-gray-200/30"
        >
          <div className="w-full flex items-center justify-between">
            {hasHref ? (
              <Link
                href={
                  item.href || "#"
                }
                className={`flex-1 py-4 text-sm hover:text-[#5F7552] transition-colors ${
                  isActive(
                    item.href
                  ) ||
                  isChildActive(
                    item.children
                  )
                    ? "text-brand-light-purple"
                    : "text-[#31402B]"
                }`}
                onClick={() =>
                  setIsMobileMenuOpen(
                    false
                  )
                }
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`flex-1 py-4 text-sm ${
                  isChildActive(
                    item.children
                  )
                    ? "text-brand-light-purple"
                    : "text-[#31402B]"
                }`}
              >
                {item.label}
              </span>
            )}

            <button
              onClick={() =>
                toggleMobileDropdown(
                  item.label
                )
              }
              className="p-4 text-[#31402B] hover:text-[#5F7552] transition-colors"
              aria-label={`Toggle ${item.label} menu`}
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>
          </div>

          {isOpen && (
            <div className="pl-4 pb-2">
              {item.children?.map(
                (child) => (
                  <Link
                    key={
                      child.label
                    }
                    href={withBase(child.href) || "#"}
                    className={`block py-3 text-sm hover:text-[#5F7552] transition-colors ${
                      isActive(
                        child.href
                      )
                        ? "text-brand-light-purple"
                        : "text-[#31402B]"
                    }`}
                    onClick={() =>
                      setIsMobileMenuOpen(
                        false
                      )
                    }
                  >
                    {
                      child.label
                    }
                  </Link>
                )
              )}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.label}
        href={
          item.href || "#"
        }
        className={`block py-4 text-sm border-b border-gray-200/30 hover:text-[#5F7552] transition-colors ${
          isActive(item.href)
            ? "text-brand-light-purple"
            : "text-[#31402B]"
        }`}
        onClick={() =>
          setIsMobileMenuOpen(
            false
          )
        }
      >
        {item.label}
      </Link>
    );
  };

  /*
   * ---------------------------------------------------------
   * DESKTOP NAVIGATION ITEM
   * ---------------------------------------------------------
   */

  const renderNavItem = (
    item: NavItem
  ) => {
    const hasChildren =
      item.children &&
      item.children.length > 0;

    const hasHref =
      item.href &&
      item.href !== "#";

    const isOpen =
      openDropdowns[item.label] ||
      false;

    if (hasChildren) {
      const itemCount =
        item.children?.length ||
        0;

      const columns =
        Math.ceil(
          itemCount / 3
        );

      const gridCols =
        columns > 3
          ? 3
          : columns;

      const colMinPx = 200;

      const minDropdownWidth =
        Math.min(
          gridCols *
            colMinPx,
          640
        );

      const effectiveMinWidth =
        Math.max(
          minDropdownWidth,
          480
        );

      return (
        <div
          key={item.label}
          className="relative group"
          onMouseEnter={() =>
            openDropdown(
              item.label
            )
          }
          onMouseLeave={() =>
            closeDropdown(
              item.label
            )
          }
        >
          {hasHref ? (
            <Link
              href={
                item.href || "#"
              }
              className={`cursor-pointer whitespace-nowrap text-sm px-[clamp(2px,calc(2.8vw-24px),16px)] py-2.5 hover:text-brand-light-purple transition-colors flex items-center gap-1 ${
                isActive(
                  item.href
                ) ||
                isChildActive(
                  item.children
                )
                  ? "text-brand-light-purple"
                  : "text-brand-dark-purple"
              }`}
            >
              {item.label}
              <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </Link>
          ) : (
            <button
              className={`cursor-pointer whitespace-nowrap text-sm px-[clamp(2px,calc(2.8vw-24px),16px)] py-2.5 hover:text-brand-light-purple transition-colors flex items-center gap-1 ${
                isChildActive(
                  item.children
                )
                  ? "text-brand-light-purple"
                  : "text-brand-dark-purple"
              }`}
            >
              {item.label}
              <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          )}

          {isOpen && (
            <div
              className="absolute top-full left-0 pt-2 bg-transparent"
              style={{
                overflow:
                  "visible",
              }}
            >
              <div
                className="bg-white backdrop-blur-md border border-gray-200/30 shadow-xl rounded-lg py-3 z-50"
                style={{
                  minWidth: `${effectiveMinWidth}px`,
                  width:
                    "max-content",
                  maxWidth:
                    "calc(100vw - 2rem)",
                  overflow:
                    "visible",
                }}
              >
                <div
                  className="grid gap-0"
                  style={{
                    gridTemplateColumns: `repeat(${gridCols}, minmax(${colMinPx}px, 1fr))`,
                  }}
                >
                  {item.children?.map(
                    (child) => (
                      <a
                        key={
                          child.label
                        }
                        href={withBase(child.href) || "#"}
                        className={`block px-5 py-3 text-sm hover:bg-[#F5F5F5] hover:text-[#5F7552] transition-colors whitespace-nowrap ${
                          isActive(
                            child.href
                          )
                            ? "text-brand-light-purple bg-purple-50"
                            : "text-[#31402B]"
                        }`}
                      >
                        {
                          child.label
                        }
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <a
        key={item.label}
        href={withBase(item.href) || "#"}
        className={`text-sm whitespace-nowrap px-[clamp(2px,calc(2.8vw-24px),16px)] py-2.5 hover:text-brand-light-purple transition-colors ${
          isActive(
            item.href
          )
            ? "text-brand-light-purple"
            : "text-brand-dark-purple"
        }`}
      >
        {item.label}
      </a>
    );
  };

  /*
   * ---------------------------------------------------------
   * NAVBAR
   * ---------------------------------------------------------
   */

  return (
    <>
      {/* Top Bar (same as homepage) */}
      <div className="hidden min-[901px]:block w-full">
        <div
          className="bg-[#1F2D22] text-white text-sm rounded-b-[24px] flex justify-between items-center gap-4 flex-wrap font-inter"
          style={{ padding: "10px calc(max(0px, (100% - 1360px) / 2) + max(2vw, 12px) + clamp(8px, 2vw, 28px))" }}
        >
          <a href="tel:1300555000" className="inline-flex items-center gap-2 text-white no-underline">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>
            1300 555 000
          </a>
          <div className="flex items-center gap-1.5">
            Follow us:
            {[
              { label: "Facebook", icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/></svg> },
              { label: "Instagram", icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg> },
              { label: "LinkedIn", icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v2c.6-1.1 2-2.2 4-2.2 4 0 4 2.6 4 6V21h-4v-5.5c0-1.6 0-3.3-2-3.3s-2 1.5-2 3.2V21h-4z"/></svg> },
            ].map((s) => (
              <a key={s.label} href={withBase("/contact-us/")} aria-label={s.label} className="w-[26px] h-[26px] rounded-full bg-[#E6C27A] text-[#22301f] inline-flex items-center justify-center">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

    <nav className={`w-full sticky top-0 z-50 border-0 transition-shadow ${scrolled ? "shadow-[0_6px_24px_-16px_rgba(30,45,34,0.35)]" : ""}`}>

      {/* Main Navigation Bar (same layout as homepage) */}
      <div className={`border-0 transition-colors ${scrolled ? "bg-white/70 backdrop-blur-[14px]" : "bg-white"}`}>
        <div className="max-w-[1360px] mx-auto" style={{ paddingInline: "max(2vw, 12px)" }}>
          <div className="flex items-center gap-5" style={{ padding: "14px clamp(8px, 2vw, 28px)" }}>

            {/* Logo */}
            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`}
              className="block flex-none w-[min(190px,52vw)] min-[901px]:w-[170px]"
              aria-label="Anaya Therapy home"
            >
              <Image
                src={AlliedBlackLogo}
                alt="Anaya Therapy Logo"
                className="block w-full h-auto"
                priority
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden min-[901px]:flex flex-1 justify-center items-center font-poppins" style={{ gap: "clamp(2px, calc(5.6vw - 48px), 32px)" }}>
              {navbarConfig.map((item) => renderNavItem(item))}
            </div>

            {/* Refer Now Button */}
            <button
              onClick={onClickReferNow}
              className="hidden min-[901px]:inline-flex flex-none items-center justify-center min-h-12 px-[26px] py-2.5 rounded-full bg-[#5F7552] hover:bg-[#4E6243] text-white font-inter font-semibold text-[17px] transition-colors cursor-pointer"
            >
              Refer Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="min-[901px]:hidden ml-auto w-12 h-12 flex items-center justify-center text-[#1F2D22]"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" strokeWidth={2.6} /> : (<span className="relative block w-[30px] h-[20px]"><span className="absolute left-0 right-0 top-0 h-[3px] rounded bg-current" /><span className="absolute left-0 right-0 top-[8.5px] h-[3px] rounded bg-current" /><span className="absolute left-0 right-0 bottom-0 h-[3px] rounded bg-current" /></span>)}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed top-[76px] left-0 right-0 bottom-0 bg-black/50 z-[45] min-[901px]:hidden"
          onClick={
            toggleMobileMenu
          }
        />
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="min-[901px]:hidden bg-white border-t border-gray-200/30 relative z-[60]">
          <div className="container px-4 py-4">
            <div className="flex flex-col font-poppins">
              {navbarConfig.map(
                (item) =>
                  renderMobileNavItem(
                    item
                  )
              )}

              {/* Mobile Refer Now Button */}
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-200/30 mt-4">
                <button
                  onClick={
                    onClickReferNow
                  }
                  className="w-full bg-primary-600 text-white px-6 py-3 font-thin rounded-full hover:bg-primary-600 transition-colors text-sm"
                >
                  Refer Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
    </>
  );
}
