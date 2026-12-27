"use client";
import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-cream/55 shadow-sm backdrop-blur-lg backdrop-saturate-150">
      <div className="wrap flex flex-wrap items-center justify-between py-4">
        <Logo />
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`${open ? "menu-in flex" : "hidden"} w-full flex-col gap-4 pt-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:pt-0`}>
          {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="hover:underline">{label}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn">Let's Talk</Link>
        </nav>
      </div>
    </header>
  );
}