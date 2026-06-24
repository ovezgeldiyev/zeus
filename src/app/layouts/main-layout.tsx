"use client";
import React from "react";
import LenisProvider from "../providers/LenisProvider";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="main">
      <LenisProvider />
      {children}
    </main>
  );
};

export default MainLayout;
