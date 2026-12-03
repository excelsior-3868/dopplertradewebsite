"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Thin bar at the top of the screen that starts the moment an internal link is clicked
// and finishes when the new route has rendered.
export default function NavProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "run" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // same page or #hash
      clearTimeout(timer.current);
      setState("run");
      timer.current = setTimeout(() => setState("idle"), 15000); // safety net
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    setState((s) => {
      if (s !== "run") return s;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setState("idle"), 300);
      return "done";
    });
  }, [pathname]);

  return <div className={`navprog ${state}`} aria-hidden="true" />;
}
