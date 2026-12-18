import type { ReactNode } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

export type StripTone = "white" | "ivory" | "mist" | "parchment" | "sage" | "stone" | "navy";

const toneStyles: Record<StripTone, string> = {
  white: "bg-white",
  ivory: "bg-[#f5f3ee]",
  mist: "bg-gradient-to-b from-[#e9f0f5] via-[#f5f8fa] to-[#fbfcfd]",
  parchment: "bg-gradient-to-br from-[#f7f3ea] via-[#f9f6ef] to-[#f1ebdd]",
  sage: "bg-gradient-to-b from-[#eef2ef] via-[#f1f5f2] to-[#f8faf9]",
  stone: "bg-[#f6f5f2]",
  navy: "bg-[#172b45]",
};

/**
 * ASI-style side-labelled strip used across inner pages.
 * On mobile the label becomes a plain heading above the content.
 */
const toneDecor: Record<StripTone, ReactNode> = {
  white: null,
  ivory: (
    <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-primary/[0.06] blur-3xl" />
  ),
  mist: (
    <>
      <div className="pointer-events-none absolute -right-16 top-0 h-80 w-80 rounded-full bg-sky/[0.16] blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-primary/[0.07] blur-3xl" />
    </>
  ),
  parchment: (
    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(195,162,85,0.16),transparent_62%)]" />
  ),
  sage: (
    <div className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full bg-sage/[0.14] blur-3xl" />
  ),
  stone: (
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(23,43,69,0.06)_1.2px,transparent_1.2px)] bg-[length:20px_20px]" />
  ),
  navy: null,
};

export function StripSection({
  id,
  tone = "white",
  className,
  children,
}: {
  label: string;
  id?: string;
  tone?: StripTone;
  className?: string;
  children: ReactNode;
}) {
  const dark = tone === "navy";
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden border-0 py-14 shadow-none md:py-16",
        toneStyles[tone],
        className
      )}
    >
      {toneDecor[tone]}
      {dark && <div className="asi-dots pointer-events-none absolute inset-0 opacity-50" />}
      <div className="asi-shell relative">{children}</div>
    </section>
  );
}

/**
 * Display title + intro paragraph. Works on light and dark bands.
 */
export function SectionIntro({
  title,
  description,
  dark = false,
  align = "left",
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      direction="up"
      className={cn(align === "center" && "text-center", className)}
    >
      <h2
        className={cn(
          "asi-display text-3xl md:text-[2.35rem]",
          dark && "!text-white"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "asi-body mt-3 max-w-2xl text-base leading-relaxed md:text-[1.05rem]",
            dark ? "!text-white/85" : "!text-slate-600",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

/**
 * Calm navy closing CTA band with animated glow accents. Identical rhythm to Home.
 */
export function CtaBand({
  id,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 overflow-hidden bg-[#172b45] py-16 md:py-20",
        className
      )}
    >
      <div className="asi-dots absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-sky/15 blur-3xl" />
      <div className="asi-shell relative text-center">
        <Reveal direction="up">
          <h2 className="asi-display mx-auto max-w-3xl text-3xl !text-white md:text-[2.5rem]">
            {title}
          </h2>
          {description && (
            <p className="asi-body mx-auto mt-4 max-w-2xl text-base !text-white/85 md:text-lg">
              {description}
            </p>
          )}
          {children && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {children}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Shared "Join Our Training Program" WhatsApp card, used at the end of several pages.
 */
export function WhatsAppTrainingCard() {
  return (
    <Reveal direction="up">
      <div className="relative overflow-hidden rounded-sm bg-gradient-to-r from-[#172b45] via-[#2e4a67] to-[#405d82] p-5 md:p-10">
        <div className="asi-dots absolute inset-0 opacity-50" />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3 md:gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage text-white md:h-14 md:w-14">
              <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />
            </span>
            <div className="min-w-0">
              <h3 className="asi-display whitespace-nowrap text-[clamp(0.82rem,4.2vw,1.5rem)] !text-white md:text-3xl">
                Join Our Training Program
              </h3>
              <p className="asi-body mt-2 max-w-xl text-sm !text-white/85 md:text-base">
                Connect with members on WhatsApp for training, mentorship, and
                discussions on evangelism.
              </p>
            </div>
          </div>
          <a
            href="https://chat.whatsapp.com/DIKintfrZjbARzYMQ1SQbN"
            target="_blank"
            rel="noopener noreferrer"
            className="asi-sage-btn shrink-0 whitespace-nowrap"
          >
            Join WhatsApp Group
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
