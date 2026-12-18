import { ReactNode } from "react";
import Reveal from "@/components/Reveal";

interface PageHeroProps {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

/**
 * ASI-style inner page title band: calm navy with dot texture,
 * Aleo display heading and a soft reveal animation.
 */
export default function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#172b45] py-14 md:py-20">
      <div className="asi-dots pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="asi-shell relative text-center">
        <Reveal direction="up">
          <h1 className="asi-display text-[2.1rem] text-white drop-shadow-[0_2px_10px_rgba(23,43,69,0.45)] sm:text-4xl md:text-5xl">{title}</h1>
          {description && (
            <p className="asi-body mx-auto mt-4 max-w-2xl text-base text-white/80 md:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
