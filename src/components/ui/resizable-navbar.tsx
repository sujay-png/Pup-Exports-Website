"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavItem {
  name: string;
  link: string;
}

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: NavItem[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose?: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger smooth floating shrink as soon as user scrolls 20px
      if (window.scrollY > 20) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      ref={ref}
      className={cn(
        "sticky inset-x-0 top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#CCB499]/60 transition-shadow duration-200",
        visible && "shadow-sm",
        className,
      )}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </motion.header>
  );
};

export const NavBody = ({ children, className }: NavBodyProps) => {
  return (
    <nav
      className={cn(
        "relative z-[60] hidden w-full flex-row items-center justify-between gap-6 xl:gap-10 px-6 lg:px-10 xl:px-14 h-20 lg:flex",
        className,
      )}
    >
      {children}
    </nav>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const pathname = usePathname();

  // Find exactly ONE active item index
  const exactIndex = items.findIndex((item) => item.link === pathname);
  const activeIndex =
    exactIndex !== -1
      ? exactIndex
      : items.findIndex(
          (item) => item.link !== "/" && pathname?.startsWith(item.link),
        );

  // Single underline owner: hovered link takes priority over active link -> zero conflict
  const underlineIndex = hoveredIdx !== null ? hoveredIdx : activeIndex;

  return (
    <div
      onMouseLeave={() => setHoveredIdx(null)}
      className={cn(
        "hidden flex-1 flex-row items-center justify-center space-x-1.5 xl:space-x-3.5 lg:flex px-4",
        className,
      )}
    >
      {items.map((item, idx) => {
        const isHighlighted = underlineIndex === idx;

        return (
          <Link
            key={`nav-link-${idx}`}
            href={item.link}
            onClick={onItemClick}
            onMouseEnter={() => setHoveredIdx(idx)}
            className={cn(
              "relative py-2 px-2 xl:px-2.5 text-xs xl:text-[13.5px] font-medium tracking-tight transition-colors duration-150 z-10 whitespace-nowrap",
              isHighlighted
                ? "text-[#714236] font-semibold"
                : "text-[#4A413C] hover:text-[#714236]",
            )}
          >
            <span className="relative z-10">{item.name}</span>

            {/* Single sliding brown underline: never conflicts between active & hover */}
            {isHighlighted && (
              <motion.span
                layoutId="navbar-brown-underline"
                transition={{
                  type: "spring",
                  stiffness: 450,
                  damping: 35,
                }}
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#714236]"
              />
            )}
          </Link>
        );
      })}
    </div>
  );
};

export const MobileNav = ({ children, className }: MobileNavProps) => {
  return (
    <nav
      className={cn(
        "relative z-50 mx-auto flex w-full flex-col items-center justify-between px-5 py-3.5 lg:hidden bg-white/95",
        className,
      )}
    >
      {children}
    </nav>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
}: MobileNavMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "absolute inset-x-0 top-full z-50 flex w-full flex-col items-start justify-start gap-4 bg-white p-5 shadow-lg border-b border-[#CCB499] text-[#4A413C]",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
  className,
}: {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
}) => {
  return (
    <button
      onClick={onClick}
      aria-label="Toggle Navigation Menu"
      className={cn(
        "p-2 rounded-lg text-[#4A413C] hover:text-[#714236] hover:bg-[#F6C992]/45 transition-colors cursor-pointer",
        className,
      )}
    >
      {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
    </button>
  );
};

export const NavbarLogo = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <Link
      href="/"
      className={cn(
        "relative z-20 flex items-center shrink-0 cursor-pointer",
        className,
      )}
    >
      {children || (
        <div className="rounded-xl bg-white px-3 py-1.5 flex items-center shrink-0 shadow-xs">
          <img
            src="/logo_black.svg"
            alt="PUP Exports"
            width={140}
            height={40}
            className="h-9 xl:h-10 w-auto object-contain"
          />
        </div>
      )}
    </Link>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 inline-flex items-center justify-center cursor-pointer";

  const variantStyles = {
    primary: "bg-[#0088cc] text-white hover:bg-[#0077b5] shadow-xs",
    secondary:
      "bg-slate-700/60 text-slate-200 hover:text-white hover:bg-slate-700 border border-slate-600",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
