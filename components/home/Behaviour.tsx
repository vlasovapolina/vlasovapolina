"use client";
import { useEffect } from "react";
import { start } from "./behaviour";

/* The page is plain server HTML; this only switches the interactions on, and off again on leaving */
export default function Behaviour() {
  useEffect(() => {
    const off = new AbortController();
    start(off.signal);
    return () => off.abort();
  }, []);
  return null;
}
