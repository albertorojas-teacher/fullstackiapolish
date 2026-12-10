"use client";

import { useRef, useState } from "react";
import { ButtonLink } from "@/components/buttons";
import { Container } from "@/components/container";

const navItems = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#preguntas", label: "Preguntas" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-surface/80 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <a
            href="#inicio"
            className="font-display text-sm font-bold tracking-[0.08em] text-chrome-bright sm:text-base"
            aria-label="JCW Inversiones, ir al inicio"
          >
            JCW <span className="text-cyan-refraction">INVERSIONES</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-on-surface-variant transition-colors hover:text-chrome-bright"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href="tel:+56934877254" className="hidden sm:inline-flex">
              <span aria-hidden="true">TEL</span>
              <span className="hidden md:inline">+56 9 3487 7254</span>
            </ButtonLink>

            <button
              ref={menuButtonRef}
              type="button"
              className="flex size-11 items-center justify-center rounded-sm border border-chrome-border text-chrome-bright lg:hidden"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-1 h-px w-5 bg-current transition-transform ${menuOpen ? "translate-y-0.75 rotate-45" : ""}`}
                />
                <span
                  className={`absolute left-0 top-2.5 h-px w-5 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform ${menuOpen ? "-translate-y-0.75 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          hidden={!menuOpen}
          className="border-t border-chrome-border bg-surface-lowest px-5 py-5 lg:hidden"
          aria-label="Navegación móvil"
        >
          <div className="mx-auto flex max-w-340 flex-col">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-chrome-border py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-on-surface-variant last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+56934877254"
              onClick={closeMenu}
              className="mt-4 inline-flex min-h-12 items-center justify-center rounded-sm bg-linear-to-r from-sapphire-vibrant to-primary-container px-6 font-display text-xs font-semibold uppercase tracking-[0.12em] text-white sm:hidden"
            >
              TEL +56 9 3487 7254
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
