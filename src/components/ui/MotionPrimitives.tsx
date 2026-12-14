"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  createSpring,
  prefersReducedMotion,
  type SpringPresetName,
} from "@/lib/d3motion";

/**
 * 21st.dev-style Magnetic Spring Button powered by d3motion-pro
 * Uses `follow` (900, 50) on pointer move and `settle` (280, 22) on release.
 */
interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: React.ReactNode;
}

export function MagneticButton({
  strength = 0.25,
  className = "",
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const springX = useRef(createSpring(0, "follow"));
  const springY = useRef(createSpring(0, "follow"));

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startLoop = () => {
    if (rafRef.current) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const x = springX.current.step(dt);
      const y = springY.current.step(dt);

      if (buttonRef.current) {
        buttonRef.current.style.transform = `translate3d(${x.toFixed(
          2
        )}px, ${y.toFixed(2)}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${(x * 0.45).toFixed(
          2
        )}px, ${(y * 0.45).toFixed(2)}px, 0)`;
      }

      if (!springX.current.isSettled() || !springY.current.isSettled()) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    if (prefersReducedMotion() || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    springX.current.setTarget(dx, "follow");
    springY.current.setTarget(dy, "follow");
    startLoop();
  };

  const handleLeave = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(event);
    springX.current.setTarget(0, "settle");
    springY.current.setTarget(0, "settle");
    startLoop();
  };

  return (
    <button
      ref={buttonRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={className}
      {...props}
    >
      <span
        ref={labelRef}
        className="inline-flex items-center justify-center gap-2 will-change-transform"
      >
        {children}
      </span>
    </button>
  );
}

/**
 * 21st.dev-style Collapsible Accordion Card with d3motion-pro `soft` spring feel
 */
interface SpringAccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  badge?: string | number;
  className?: string;
}

export function SpringAccordion({
  title,
  defaultOpen = true,
  children,
  badge,
  className = "",
}: SpringAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#2A2A2E] bg-[#1C1C20] transition-colors ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-white transition-colors hover:bg-white/[0.03]"
      >
        <span className="flex items-center gap-2">
          <span>{title}</span>
          {badge !== undefined && (
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/75 tabular-nums">
              {badge}
            </span>
          )}
        </span>
        <ChevronDown
          className="h-4 w-4 text-white/60 transition-transform duration-300"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </button>

      <div
        className="grid transition-[grid-template-rows,opacity] duration-300"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          opacity: open ? 1 : 0,
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#2A2A2E] px-4 py-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Spring Pop Badge (`pop` 520, 16) for Cart & Counter updates
 */
export function SpringPopBadge({
  value,
  className = "",
  "data-testid": dataTestId,
}: {
  value: number;
  className?: string;
  "data-testid"?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const prevValue = useRef(value);

  useEffect(() => {
    if (value === prevValue.current || prefersReducedMotion()) {
      prevValue.current = value;
      return;
    }
    prevValue.current = value;
    const node = spanRef.current;
    if (!node) return;

    const spr = createSpring(1.32, "pop" satisfies SpringPresetName);
    spr.setTarget(1);
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const scale = spr.step(dt);
      node.style.transform = `scale(${scale.toFixed(3)})`;
      if (!spr.isSettled()) {
        raf = requestAnimationFrame(tick);
      } else {
        node.style.transform = "scale(1)";
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span ref={spanRef} data-testid={dataTestId} className={className}>
      {value > 99 ? "99+" : value}
    </span>
  );
}
