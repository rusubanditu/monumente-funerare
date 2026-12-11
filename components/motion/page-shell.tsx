"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useRef } from "react";
import { MotionDirector } from "@/components/motion/motion-director";

/**
 * Wraps every page. Keyed by the path, so each navigation mounts a fresh page
 * (and a fresh motion director that runs after that page is in place). Pages
 * reached by navigation fade in softly; the first page of a visit does not,
 * so nothing delays what the visitor came to see.
 */
export function PageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const first = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== first.current) navigated.current = true;

  return (
    <div key={pathname} className={navigated.current ? "page-enter" : undefined}>
      {children}
      <MotionDirector />
    </div>
  );
}
