"use client";
import Lenis from "lenis";
import { useEffect } from "react";

export const lenisRef = { current: null as Lenis | null };

const LenisProvider = () => {
  useEffect(() => {
    if (!lenisRef.current) {
      lenisRef.current = new Lenis();
    }

    function raf(time: number) {
      lenisRef.current!.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return null;
};

export const startLenis = () => {
  if (lenisRef.current) {
    lenisRef.current.start();
  }
};

export const stopLenis = () => {
  if (lenisRef.current) {
    lenisRef.current.stop();
  }
};

export default LenisProvider;
