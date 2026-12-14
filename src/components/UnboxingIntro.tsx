"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ShoppingBag } from "lucide-react";
import {
  clamp,
  prefersReducedMotion,
  seg,
  softEase,
  springEase,
} from "@/lib/d3motion";

interface UnboxingIntroProps {
  forceShow?: boolean;
  onComplete?: () => void;
}

const INTRO_DURATION = 1.85; // seconds

export function UnboxingIntro({
  forceShow = false,
  onComplete,
}: UnboxingIntroProps) {
  const [visible, setVisible] = useState(forceShow);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setVisible(false);
    try {
      window.sessionStorage.setItem("wb_unbox_seen", "1");
    } catch {
      // ignore storage restrictions
    }
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    let shouldPlay = forceShow;
    if (!shouldPlay) {
      try {
        shouldPlay = !window.sessionStorage.getItem("wb_unbox_seen");
      } catch {
        shouldPlay = false;
      }
    }

    if (!shouldPlay) return;

    const frameId = requestAnimationFrame(() => {
      setVisible(true);
    });

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      setProgress(clamp(elapsed / INTRO_DURATION));
      if (elapsed < INTRO_DURATION) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        dismiss();
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    // Expose deterministic d3Motion hook per d3motion-pro spec
    if (typeof window !== "undefined") {
      (window as unknown as { d3Motion?: unknown }).d3Motion = {
        duration: INTRO_DURATION,
        fps: 60,
        width: 1280,
        height: 720,
        renderAt(t: number) {
          setProgress(clamp(t / INTRO_DURATION));
          return false;
        },
      };
    }

    return () => {
      cancelAnimationFrame(frameId);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [forceShow, dismiss]);

  if (!visible) return null;

  const t = progress * INTRO_DURATION;
  const lidOpen = springEase(seg(t, 0.12, 0.58));
  const logoRise = springEase(seg(t, 0.34, 1.05));
  const badgePop = springEase(seg(t, 0.6, 1.15));
  const overlayFade = 1 - softEase(seg(t, 1.48, INTRO_DURATION));

  const leftFlapAngle = -125 * lidOpen;
  const rightFlapAngle = 125 * lidOpen;
  const logoY = 64 - 118 * logoRise;
  const logoScale = 0.55 + 0.45 * logoRise;

  return (
    <div
      role="dialog"
      aria-label="WhatBytes Storefront Intro"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B] text-white"
      style={{ opacity: clamp(overlayFade, 0, 1) }}
    >
      {/* Subtle Radial Studio Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255,255,255,0.08) 0%, rgba(9,9,11,0) 58%)",
        }}
      />

      {/* Unboxing Stage */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Emerging WhatBytes Logo */}
        <div
          className="relative z-20 flex flex-col items-center"
          style={{
            transform: `translate3d(0, ${logoY.toFixed(
              1
            )}px, 0) scale(${logoScale.toFixed(3)})`,
            opacity: clamp(logoRise * 1.4, 0, 1),
          }}
        >
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-[#FFFFFF] text-[#09090B] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            <ShoppingBag className="h-8 w-8 stroke-[1.7]" />
          </div>
          <span className="text-2xl font-bold tracking-[0.26em] text-white uppercase sm:text-3xl">
            WHATBYTES
          </span>
          <span
            className="mt-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-white/80 uppercase"
            style={{
              opacity: clamp(badgePop, 0, 1),
              transform: `scale(${(0.85 + 0.15 * badgePop).toFixed(3)})`,
            }}
          >
            Curated Storefront
          </span>
        </div>

        {/* 3D Shopping Box */}
        <div className="relative z-10 mt-2 h-28 w-40">
          {/* Left Lid Flap */}
          <div
            className="absolute -top-2 left-0 h-5 w-20 origin-left rounded-t-md border border-white/20 bg-[#27272A]"
            style={{
              transform: `perspective(400px) rotateZ(${leftFlapAngle.toFixed(
                1
              )}deg)`,
            }}
          />
          {/* Right Lid Flap */}
          <div
            className="absolute -top-2 right-0 h-5 w-20 origin-right rounded-t-md border border-white/20 bg-[#27272A]"
            style={{
              transform: `perspective(400px) rotateZ(${rightFlapAngle.toFixed(
                1
              )}deg)`,
            }}
          />
          {/* Box Interior Rim */}
          <div className="absolute inset-x-0 top-0 h-4 rounded-t-lg border border-white/15 bg-[#09090B]" />
          {/* Box Front Face */}
          <div className="absolute inset-x-0 bottom-0 top-3 flex items-center justify-center rounded-b-xl border border-white/20 bg-gradient-to-b from-[#1C1C20] to-[#121215] shadow-2xl">
            <div className="h-1 w-10 rounded-full bg-white/20" />
          </div>
        </div>
      </div>

      {/* Skip Control */}
      <button
        type="button"
        onClick={dismiss}
        className="mt-10 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-white/75 uppercase transition-colors hover:border-white hover:text-white"
      >
        Skip Intro
      </button>
    </div>
  );
}
