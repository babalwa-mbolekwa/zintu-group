import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={clsx("py-16 sm:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={clsx("text-sm font-semibold uppercase tracking-widest", className ?? "text-gold")}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  eyebrowClass,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  eyebrowClass?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow className={eyebrowClass}>{eyebrow}</Eyebrow>}
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </div>
  );
}

type ButtonProps = ComponentProps<typeof Link> & { variant?: "primary" | "secondary" | "light" };

export function ButtonLink({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <Link
      {...props}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors",
        variant === "primary" && "bg-brand text-white hover:bg-brand-dark",
        variant === "secondary" && "border border-ink/15 bg-white text-ink hover:border-ink/40",
        variant === "light" && "bg-white text-brand hover:bg-paper",
        className,
      )}
    />
  );
}
