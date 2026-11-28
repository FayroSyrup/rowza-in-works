"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaXmark } from "react-icons/fa6";
import { navLinks } from "@/data/site";

export default function Navbar() {
  // Controls the phone menu
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-3xl px-5 py-3">
        <Link href="/#home" className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Rowza<span style={{ color: "var(--lav-600)" }}>.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:opacity-70">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Phone menu button */}
        <button
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FaXmark size={22} /> : <FaBars size={22} />}
        </button>
      </nav>

      {/* Phone menu */}
      {open && (
        <ul className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-4 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 font-medium"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}