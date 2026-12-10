"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Tent, HardHat, MonitorSmartphone } from "lucide-react";
import clsx from "clsx";
import { HeroBackground } from "./HeroBackground";
import { HERO_BG, HERO_IMAGES } from "@/lib/site";

type Slide = {
  id: string;
  label: string;
  /** Colour of the progress bar fill */
  barClass: string;
  /** Background colour (shown when there is no photo) */
  bg: string;
  /** Background photo path, set in HERO_IMAGES in src/lib/site.ts */
  image?: string;
  eyebrowClass: string;
  ctaClass: string;
  eyebrow: string;
  title: string;
  text: string;
  primary: { href: string; label: string };
  visual?: ReactNode;
};

const SLIDES: Slide[] = [
  {
    id: "group",
    barClass: "bg-gold",
    label: "Zintu Group",
    bg: HERO_BG.group,
    image: HERO_IMAGES.group,
    eyebrowClass: "text-gold",
    ctaClass: "bg-white text-brand hover:bg-paper",
    eyebrow: "From Sterkspruit, for the Eastern Cape",
    title: "One company. Multiple services. Built on community.",
    text: "Zintu Group brings together event equipment hire, construction and technology — serving families, businesses, municipalities and government departments across the Eastern Cape and beyond.",
    primary: { href: "/contact#quote", label: "Get a quote" },
  },
  {
    id: "events",
    barClass: "bg-white",
    label: "Zintu Events",
    bg: HERO_BG.events,
    image: HERO_IMAGES.events,
    eyebrowClass: "text-white/70",
    ctaClass: "bg-white text-events hover:bg-paper",
    eyebrow: "Zintu Events",
    title: "Tents, chairs, toilets & sound — delivered and set up.",
    text: "Everything for imigidi, funerals, weddings, parties, thanksgivings and government events.",
    primary: { href: "/events", label: "See more" },
    visual: <Tent className="size-full" strokeWidth={0.75} />,
  },
  {
    id: "construction",
    barClass: "bg-construction",
    label: "Zintu Construction",
    bg: HERO_BG.construction,
    image: HERO_IMAGES.construction,
    eyebrowClass: "text-construction-light",
    ctaClass: "bg-construction text-white hover:brightness-110",
    eyebrow: "Zintu Construction",
    title: "Building homes and infrastructure that last.",
    text: "From house plans to handover — building, plumbing, electrical, solar and borehole drilling.",
    primary: { href: "/construction", label: "See more" },
    visual: <HardHat className="size-full text-construction" strokeWidth={0.75} />,
  },
  {
    id: "tech",
    barClass: "bg-white",
    label: "Zintu Tech",
    bg: HERO_BG.tech,
    image: HERO_IMAGES.tech,
    eyebrowClass: "text-white/70",
    ctaClass: "bg-white text-tech hover:bg-paper",
    eyebrow: "Zintu Tech",
    title: "Websites and apps that bring you customers.",
    text: "Modern websites, web apps and mobile apps — and SEO so people find you on Google.",
    primary: { href: "/tech", label: "See more" },
    visual: <MonitorSmartphone className="size-full" strokeWidth={0.75} />,
  },
];

const AUTOPLAY_MS = 7000;

export function HeroCarousel() {
  // `pos` can go one past the last slide, onto a copy of the first slide,
  // so the carousel always moves forward and loops forever without rewinding.
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [keyboardPaused, setKeyboardPaused] = useState(false);
const [hovered, setHovered] = useState(false);
const paused = keyboardPaused || hovered;
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = SLIDES.length;
  const index = pos % count;

  const next = useCallback(() => {
    setAnimate(true);
    // Reduced motion has no slide animation to finish, so wrap straight to slide 1.
    setPos((p) => (reducedMotion ? (p + 1) % count : Math.min(p + 1, count)));
  }, [count, reducedMotion]);

  const prev = useCallback(() => {
    if (pos === 0 && reducedMotion) {
      setPos(count - 1);
    } else if (pos === 0) {
      // Jump (without animating) to the copy of slide 1 at the end, then slide back to the last slide.
      setAnimate(false);
      setPos(count);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setPos(count - 1);
        }),
      );
    } else {
      setAnimate(true);
      setPos(pos - 1);
    }
  }, [pos, count, reducedMotion]);

  const go = useCallback((i: number) => {
    setAnimate(true);
    setPos(i);
  }, []);

  // After sliding onto the copy of slide 1, silently snap back to the real slide 1.
  const onTrackTransitionEnd = () => {
    if (pos === count) {
      setAnimate(false);
      setPos(0);
    }
  };

  // With "reduce motion" switched on, slides change instantly instead of sliding.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      data-hero
      aria-roledescription="carousel"
      aria-label="Zintu Group highlights"
      className="relative overflow-hidden text-white"
      // Pause only while someone is using the keyboard inside the carousel
      onFocus={(e) => setKeyboardPaused(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchStartX.current = null;
      }}
    >
      <div
        className={clsx("flex", animate && !reducedMotion && "transition-transform duration-700 ease-out")}
        style={{ transform: `translateX(-${pos * 100}%)` }}
        onTransitionEnd={(e) => e.target === e.currentTarget && onTrackTransitionEnd()}
      >
        {[...SLIDES, SLIDES[0]].map((s, i) => {
          const isClone = i === count;
          const Heading = i === 0 ? "h1" : "h2"; // the copy uses h2 so there is only one h1
          return (
            <div
              key={isClone ? "clone" : s.id}
              role={isClone ? undefined : "group"}
              aria-roledescription={isClone ? undefined : "slide"}
              aria-label={isClone ? undefined : `${i + 1} of ${count}: ${s.label}`}
              aria-hidden={isClone || undefined}
              inert={i !== pos}
              className={clsx("relative w-full shrink-0", s.bg)}
            >
              <HeroBackground src={s.image} priority={i === 0} />
              {!s.image && <div aria-hidden className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-white/5 blur-3xl" />}
              <div className="relative mx-auto grid min-h-[560px] w-full max-w-6xl items-center gap-10 px-5 pb-24 pt-36 sm:min-h-[680px] sm:px-8 sm:pt-40 lg:grid-cols-[1.6fr_1fr]">
                <div>
                  <p className={clsx("text-sm font-semibold uppercase tracking-widest", s.eyebrowClass)}>{s.eyebrow}</p>
                  <Heading className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
                    {s.title}
                  </Heading>
                  <p className="mt-6 max-w-2xl text-lg text-white/80">{s.text}</p>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Link
                      href={s.primary.href}
                      className={clsx("inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition", s.ctaClass)}
                    >
                      {s.primary.label}
                    </Link>
                  </div>
                </div>
                {s.visual && !s.image && (
                  <div aria-hidden className="hidden justify-self-center text-white/25 lg:block lg:size-72">
                    {s.visual}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress indicators: short lines, the active one fills up, then moves to the next slide */}
      <div className="absolute inset-x-0 bottom-8">
        <div
  className="mx-auto flex w-fit justify-center gap-2 px-5 sm:px-8"
  role="tablist"
  aria-label="Choose a slide"
  // Pause while the mouse is over the progress lines (not on touch screens, where "hover" would get stuck)
  onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
  onPointerLeave={() => setHovered(false)}
>
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${s.label}`}
              onClick={() => go(i)}
              className="group py-3"
            >
              <span className="block h-1 w-10 overflow-hidden rounded-full bg-white/30 transition-colors group-hover:bg-white/50 sm:w-12">
                {i === index && <ProgressFill key={index} className={s.barClass} paused={paused} onDone={next} />}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * The filling line. Uses the browser's Web Animations API, so it needs no CSS keyframes;
 * when the fill finishes, it moves the carousel to the next slide.
 */
function ProgressFill({ className, paused, onDone }: { className: string; paused: boolean; onDone: () => void }) {
  const ref = useRef<HTMLSpanElement>(null);
  const animation = useRef<Animation | null>(null);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const anim = el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: AUTOPLAY_MS,
      easing: "linear",
      fill: "forwards",
    });
    anim.onfinish = () => onDoneRef.current();
    animation.current = anim;
    return () => anim.cancel();
  }, []);

  useEffect(() => {
    if (paused) animation.current?.pause();
    else animation.current?.play();
  }, [paused]);

  return <span ref={ref} className={clsx("block h-full origin-left rounded-full", className)} />;
}
