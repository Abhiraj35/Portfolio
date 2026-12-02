"use client";
import { navbarConfig } from "@/config/Navbar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

import Container from "./Container";
import { ThemeToggleButton } from "./ThemeSwitch";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <Container className="sticky top-0 z-20 rounded-md py-4 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between sm:px-2">
        <nav aria-label="Primary">
          <div className="flex items-center justify-center gap-1 sm:gap-2">
            {navbarConfig.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md px-2.5 text-sm transition-colors duration-200 hover:underline hover:decoration-2 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    isActive
                      ? "font-medium text-foreground"
                      : "text-secondary hover:text-foreground",
                  )}
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggleButton variant="circle" start="top-right" blur />
        </div>
      </div>
    </Container>
  );
}
