"use client";

import dynamic from "next/dynamic";

// Agentation is a dev-only feedback toolbar; the env check is replaced at build
// time, so production bundles never load it
const Agentation =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("agentation").then((m) => m.Agentation), { ssr: false })
    : () => null;

export default function DevToolbar() {
  return <Agentation appName='GitSpot' />;
}
