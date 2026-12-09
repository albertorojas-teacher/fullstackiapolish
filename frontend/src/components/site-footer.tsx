import { Container } from "@/components/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-chrome-border bg-surface-lowest py-10">
      <Container>
        <div className="grid gap-8 md:grid-cols-3 md:items-end">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.08em] text-chrome-bright">
              JCW <span className="text-cyan-refraction">INVERSIONES</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-on-surface-variant">
              Restauración y pulido especializado de cristales.
            </p>
          </div>

          <div>
            <p className="font-display text-xs uppercase tracking-[0.12em] text-on-surface-variant">
              Cobertura
            </p>
            <p className="mt-2 text-sm text-chrome-bright">Todo Chile</p>
          </div>

          <div className="md:text-right">
            <p className="font-display text-xs uppercase tracking-[0.12em] text-on-surface-variant">
              Contacto
            </p>
            <a
              href="tel:+56934877254"
              className="mt-2 inline-block font-display text-lg font-semibold text-chrome-bright hover:text-cyan-refraction"
            >
              +56 9 3487 7254
            </a>
          </div>
        </div>

        <p className="mt-8 border-t border-chrome-border pt-6 text-xs text-on-surface-variant">
          © 2026 JCW Inversiones. Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  );
}
