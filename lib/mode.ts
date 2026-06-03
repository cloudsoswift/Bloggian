import { notFound } from "next/navigation";

export function ensureDevMode() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }
}

export function isDevMode() {
  return process.env.NODE_ENV === "development";
}
