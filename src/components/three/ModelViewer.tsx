"use client";

// Shows a still picture of a product, and swaps in a live 3D model you can
// turn by dragging, but only when all of these are true:
//   - a model file exists (ModelStage checks this at build time)
//   - the screen is wide (851px+) and the visitor has not asked for
//     reduced motion
//   - the visitor asks for it: the "Turn in 3D" button, or pressing on
//     the picture. (Not on hover: Chrome sends hover events when the page
//     moves under a resting cursor, which loaded the model on its own.)
// Waiting for that keeps three.js (about 1.3 s of main-thread work on a
// slow machine) out of the page load. Otherwise the still picture simply
// stays, which is also what search engines, phones and anyone without
// WebGL see.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import type { Viewer } from "@/lib/three-viewer";

const QUERY = "(min-width: 851px) and (prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const canUse3D = () => window.matchMedia(QUERY).matches;
const notOnServer = () => false;

export type ModelPoster = {
  src: string;
  alt: string;
  // A file from public/models has no known size, so it fills its box;
  // a regular product photo passes its real size.
  width?: number;
  height?: number;
};

type ModelViewerProps = {
  model: string | null;
  poster: ModelPoster;
  label: string;
  preload?: boolean;
  className?: string;
};

export default function ModelViewer({
  model,
  poster,
  label,
  preload = false,
  className = "relative",
}: ModelViewerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const [wanted, setWanted] = useState(false);
  const enabled = useSyncExternalStore(subscribe, canUse3D, notOnServer);
  const ready = status === "ready";

  useEffect(() => {
    const frameEl = frameRef.current;
    const canvas = canvasRef.current;
    if (!model || !enabled || !wanted || !frameEl || !canvas) return;

    let disposed = false;
    let onScreen = false;
    const controller = new AbortController();

    const syncActive = () =>
      viewerRef.current?.setActive(onScreen && document.visibilityState === "visible");

    const load = async () => {
      setStatus("loading");
      try {
        const response = await fetch(model, { signal: controller.signal });
        if (!response.ok) throw new Error(`model ${response.status}`);
        const buffer = await response.arrayBuffer();
        const { createViewer } = await import("@/lib/three-viewer");
        if (disposed) return;
        const viewer = await createViewer(canvas, buffer);
        if (disposed) {
          viewer.dispose();
          return;
        }
        viewerRef.current = viewer;
        setStatus("ready");
        syncActive();
      } catch (error) {
        // Network error, no WebGL, or a broken file: the still picture stays.
        if (disposed) return;
        setStatus("failed");
        console.warn("3D viewer unavailable, showing still image.", error);
      }
    };

    load();
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        syncActive();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(frameEl);
    document.addEventListener("visibilitychange", syncActive);

    return () => {
      disposed = true;
      controller.abort();
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncActive);
      viewerRef.current?.dispose();
      viewerRef.current = null;
      setStatus("idle");
    };
  }, [model, enabled, wanted]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!viewerRef.current) return;
    if (event.key === "ArrowLeft") viewerRef.current.nudge(-0.25);
    else if (event.key === "ArrowRight") viewerRef.current.nudge(0.25);
    else return;
    event.preventDefault();
  };

  const sized = poster.width && poster.height;

  return (
    <div
      ref={frameRef}
      // Pass a positioned class (relative / absolute); defaults to relative.
      className={className}
      role="group"
      aria-label={label}
      onPointerDown={() => setWanted(true)}
    >
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-rd ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        {sized ? (
          <Image
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            preload={preload}
            // Product photos are small files, so they are allowed to grow
            // to at most 1.5x their real size to fill the stage.
            style={{ height: `min(78%, ${Math.round(poster.height! * 1.5)}px)` }}
            className="w-auto max-w-full object-contain mix-blend-multiply"
          />
        ) : (
          <Image
            src={poster.src}
            alt={poster.alt}
            fill
            preload={preload}
            sizes="(min-width: 851px) 40vw, 90vw"
            className="object-contain mix-blend-multiply"
          />
        )}
      </div>

      {model && (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${poster.alt}, 3D model. Use the left and right arrow keys to turn it.`}
          aria-hidden={ready ? undefined : true}
          tabIndex={ready ? 0 : -1}
          onKeyDown={onKeyDown}
          className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-500 ease-rd active:cursor-grabbing ${
            ready ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
      )}

      {ready && (
        <p className="pointer-events-none absolute right-0 bottom-0 left-0 text-center font-mono text-[12px] tracking-[0.08em] text-rd-graphite uppercase">
          Drag to turn
        </p>
      )}

      {model && enabled && !ready && (
        <button
          type="button"
          onClick={() => setWanted(true)}
          disabled={status !== "idle"}
          className="absolute bottom-3 left-1/2 min-h-[44px] -translate-x-1/2 cursor-pointer bg-rd-ink px-4 font-mono text-[12px] tracking-[0.06em] text-rd-paper uppercase transition-colors duration-200 hover:bg-rd-red disabled:cursor-not-allowed disabled:opacity-80 disabled:hover:bg-rd-ink"
        >
          {status === "loading"
            ? "Loading 3D…"
            : status === "failed"
              ? "3D view unavailable"
              : "Turn in 3D"}
        </button>
      )}
    </div>
  );
}
