"use client";
import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";

export default function MenuButton({ children, ...props }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#"
        role="button"
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
        {...props}
      >
        {children}
      </a>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </>
  );
}
