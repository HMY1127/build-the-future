"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        className={cn("sticky top-0 z-10 flex w-full items-center justify-center bg-transparent")}
        style={{ height: "73px", padding: "20px 0" }}
      >
        <nav
          className="flex w-full flex-row items-center justify-between"
          style={{ maxWidth: "1305px", height: "33px" }}
        >
          <Image src="/images/logo.svg" alt="Logo" width={138} height={45} />
          <Image
            src="/images/menu.svg"
            alt="Menu"
            width={32}
            height={32}
            className="cursor-pointer"
            onClick={() => setOpen(true)}
          />
        </nav>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-12"
          style={{ background: "rgba(0,0,0,0.95)" }}
        >
          <button
            className="absolute right-6 top-6 text-white text-3xl leading-none"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
          {[
            { label: "Home", href: "/" },
            { label: "Work", href: "/works" },
            { label: "News", href: "/news" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="font-bold text-white"
              style={{ fontFamily: "Afacad, sans-serif", fontSize: "48px" }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
