"use client";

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
                    href={
                      child.href ||
                      "#"
                    }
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
        columns > 4
          ? 4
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
              className={`cursor-pointer text-sm hover:text-brand-light-purple transition-colors flex items-center gap-1 ${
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

              <ChevronDown className="w-4 h-4" />
            </Link>
          ) : (
            <button
              className={`cursor-pointer text-sm hover:text-brand-light-purple transition-colors flex items-center gap-1 ${
                isChildActive(
                  item.children
                )
                  ? "text-brand-light-purple"
                  : "text-brand-dark-purple"
              }`}
            >
              {item.label}

              <ChevronDown className="w-4 h-4" />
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
                        href={
                          child.href ||
                          "#"
                        }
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
        href={
          item.href || "#"
        }
        className={`text-sm px-4 hover:text-brand-light-purple transition-colors ${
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
    <nav className="w-full sticky top-0 z-50 border-0">

      {/* Phone Bar */}
      <div className="bg-brand-dark-purple backdrop-blur-md text-white py-1 border-0">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="flex items-center gap-2">
            <Image
              src={
                PhoneCallIcon
              }
              alt="Phone Call Icon"
              width={16}
              height={16}
            />

            <span className="text-sm">
              1300 555 000
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/30 backdrop-blur-md border-0">
        <div className="px-4">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`}
              className="flex items-center transition-opacity"
            >
              <Image
                src={
                  AlliedBlackLogo
                }
                alt="Anaya Therapy Logo"
                height={10}
                width={100}
                className="h-auto w-auto"
                priority
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex font-poppins items-center gap-8">
              {navbarConfig.map(
                (item) =>
                  renderNavItem(
                    item
                  )
              )}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">

              {/* Refer Now Button */}
              <button
                onClick={
                  onClickReferNow
                }
                className="hidden xl:block bg-primary-600 text-white px-6 py-2 font-thin rounded-full hover:bg-primary-600 transition-colors cursor-pointer"
              >
                Refer Now
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={
                  toggleMobileMenu
                }
                className="xl:hidden w-10 h-10 flex items-center justify-center text-[#31402B]"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed top-[84px] left-0 right-0 bottom-0 bg-black/50 z-[45] xl:hidden"
          onClick={
            toggleMobileMenu
          }
        />
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-200/30 relative z-[60]">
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
  );
}
