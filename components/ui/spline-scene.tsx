"use client";

import { Suspense, lazy } from "react";

// Lazy-load the heavy Spline runtime so the first paint stays fast.
const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

/**
 * Reusable Spline scene wrapper.
 * Pass a Spline `scene` URL (.splinecode). Falls back to a subtle loader.
 */
export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="relative h-12 w-12">
            <span className="absolute inset-0 rounded-full border border-accent/40" />
            <span className="absolute inset-0 rounded-full border-t-2 border-accent animate-spin" />
          </div>
        </div>
      }
    >
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}

export default SplineScene;
