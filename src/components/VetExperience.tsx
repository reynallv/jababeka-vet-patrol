"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Clock, HeartHandshake, MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { gsap, registerGsap } from "@/lib/gsap";
import {
  PET_MODES,
  PET_TYPES,
  type PetModeId,
  VET_BUSINESS,
  VET_FAQS,
  VET_MENU,
  VET_STEPS,
} from "@/data/vet";
import {
  DummyChatbot,
  ModeBottomSheet,
  ModernFooter,
  ModernNavbar,
  useThemeAndLang,
} from "@/components/StudioWidgets";
import { RichSections } from "@/components/RichSections";

export function VetExperience() {
  const [activeId, setActiveId] = useState<PetModeId>("grooming");
  const [activeHotspotId, setActiveHotspotId] = useState<string>(PET_MODES[0].hotspots[0].id);
  const [selectedVariant, setSelectedVariant] = useState<number>(0);
  const [petType, setPetType] = useState<string>(PET_TYPES[0].id);
  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [sheetOpen, setSheetOpen] = useState(false);

  const { dark, toggleDark, lang, toggleLang } = useThemeAndLang();

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2Ref = useRef<HTMLDivElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const ch4Ref = useRef<HTMLDivElement>(null);
  const ch5Ref = useRef<HTMLDivElement>(null);

  const mode = useMemo(
    () => PET_MODES.find((m) => m.id === activeId) ?? PET_MODES[0],
    [activeId]
  );

  const activeHotspot =
    mode.hotspots.find((h) => h.id === activeHotspotId) ?? mode.hotspots[0];

  const selectedPetObj =
    PET_TYPES.find((p) => p.id === petType) ?? PET_TYPES[0];

  useEffect(() => {
    setActiveHotspotId(mode.hotspots[0].id);
    setSelectedVariant(0);
    if (rootRef.current) {
      rootRef.current.style.setProperty("--vp-accent", mode.accent);
      rootRef.current.style.setProperty("--vp-accent-soft", mode.accentSoft);
    }
    if (visualRef.current) {
      gsap.fromTo(
        visualRef.current,
        { scale: 0.96, opacity: 0.85 },
        { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
      );
    }
  }, [mode]);

  const handleSelectMode = (nextId: PetModeId) => {
    setActiveId(nextId);
    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    registerGsap();
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    // DESKTOP 5-CHAPTER PINNED CHOREOGRAPHY
    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressRef.current) progressRef.current.style.width = `${p * 100}%`;
            setChapterIndex(Math.min(4, Math.floor(p * 5)));
          },
        },
      });

      gsap.set(visualRef.current, { left: "73%", top: "50%", width: "36vw", height: "68vh", scale: 1, rotate: 0, borderRadius: 28, opacity: 1 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2Ref.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], { opacity: 0, y: 28, pointerEvents: "none" });
      gsap.set(washRef.current, { opacity: 0, scale: 0.88 });

      tl.to(ch1Ref.current, { opacity: 0, y: -32, pointerEvents: "none", duration: 0.14 }, 0.12)
        .to(visualRef.current, { left: "50%", top: "53%", width: "26vw", height: "54vh", borderRadius: 24, duration: 0.22, ease: "power2.inOut" }, 0.14)
        .to(ch2Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.24)
        .to(ch2Ref.current, { opacity: 0, y: -28, pointerEvents: "none", duration: 0.13 }, 0.42)
        .to(visualRef.current, { left: "74%", top: "52%", width: "34vw", height: "66vh", scale: 1.07, rotate: -1.6, borderRadius: 30, duration: 0.22, ease: "power2.inOut" }, 0.44)
        .to(washRef.current, { opacity: 0.34, scale: 1.15, duration: 0.22 }, 0.44)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.52)
        .to(ch3Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.12 }, 0.68)
        .to(washRef.current, { opacity: 0.12, scale: 1, duration: 0.18 }, 0.68)
        .to(visualRef.current, { left: "61%", top: "52%", width: "36vw", height: "64vh", scale: 1, rotate: 0, borderRadius: 26, duration: 0.2, ease: "power2.inOut" }, 0.7)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.15 }, 0.76)
        .to(ch4Ref.current, { opacity: 0, y: -24, pointerEvents: "none", duration: 0.11 }, 0.88)
        .to(visualRef.current, { left: "26%", top: "53%", width: "32vw", height: "62vh", borderRadius: 28, duration: 0.18, ease: "power2.inOut" }, 0.88)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.14 }, 0.92);
    });

    // MOBILE 5-CHAPTER PINNED CHOREOGRAPHY
    mm.add("(max-width: 1023px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressRef.current) progressRef.current.style.width = `${p * 100}%`;
            setChapterIndex(Math.min(4, Math.floor(p * 5)));
          },
        },
      });

      gsap.set(visualRef.current, { left: "50%", top: "74%", width: "86vw", height: "35svh", scale: 1, rotate: 0, borderRadius: 24, opacity: 1 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2Ref.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], { opacity: 0, y: 24, pointerEvents: "none" });
      gsap.set(washRef.current, { opacity: 0, scale: 0.9 });

      tl.to(ch1Ref.current, { opacity: 0, y: -24, pointerEvents: "none", duration: 0.13 }, 0.12)
        .to(visualRef.current, { left: "50%", top: "43%", width: "74vw", height: "27svh", borderRadius: 22, duration: 0.22, ease: "power2.inOut" }, 0.14)
        .to(ch2Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.24)
        .to(ch2Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.12 }, 0.42)
        .to(visualRef.current, { left: "50%", top: "62%", width: "92vw", height: "44svh", scale: 1.06, rotate: -1.4, borderRadius: 28, opacity: 0.34, duration: 0.22, ease: "power2.inOut" }, 0.44)
        .to(washRef.current, { opacity: 0.4, scale: 1.12, duration: 0.22 }, 0.44)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.52)
        .to(ch3Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.12 }, 0.68)
        .to(washRef.current, { opacity: 0.12, scale: 1, duration: 0.16 }, 0.68)
        .to(visualRef.current, { left: "50%", top: "44%", width: "86vw", height: "35svh", scale: 1, rotate: 0, borderRadius: 24, opacity: 1, duration: 0.2, ease: "power2.inOut" }, 0.7)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.15 }, 0.76)
        .to(ch4Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.11 }, 0.87)
        .to(visualRef.current, { left: "50%", top: "24%", width: "82vw", height: "20svh", borderRadius: 20, opacity: 0.9, duration: 0.18, ease: "power2.inOut" }, 0.88)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.14 }, 0.92);
    });

    return () => mm.revert();
  }, []);

  const scrollToChapter = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const total = track.offsetHeight - window.innerHeight;
    const targets = [0, 0.3, 0.58, 0.82, 0.99];
    window.scrollTo({ top: track.offsetTop + total * (targets[idx] ?? 0), behavior: "smooth" });
  };

  const waUrl = useMemo(() => {
    const text = `Halo Jababeka Vet Patrol Express, saya ingin reservasi ${mode.name} — ${mode.variants[selectedVariant]?.label} untuk anabul (${selectedPetObj.label}).`;
    return `${VET_BUSINESS.whatsappHref}?text=${encodeURIComponent(text)}`;
  }, [mode, selectedVariant, selectedPetObj]);

  const switcherItems = PET_MODES.map((m) => ({
    id: m.id,
    name: m.name,
    subtitle: m.specsLeft[0].sub,
    badge: m.badge,
    image: m.image,
    accent: m.accent,
  }));

  return (
    <div ref={rootRef} className="relative min-h-screen bg-mintmist text-pine">
      {/* MODERN FLOATING GLASS NAVBAR */}
      <ModernNavbar
        brandName={VET_BUSINESS.shortName}
        locationBadge="Ruko Monaco · Jababeka"
        accent={mode.accent}
        modes={PET_MODES.map((m) => ({ id: m.id, label: m.shortLabel, accent: m.accent }))}
        activeModeId={activeId}
        onSelectMode={(id) => handleSelectMode(id as PetModeId)}
        onOpenMobileSheet={() => setSheetOpen(true)}
        dark={dark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        ctaLabel={lang === "id" ? "Booking Klinik" : "Book Visit"}
        onCtaClick={() => scrollToChapter(4)}
        progressRef={progressRef}
      />

      {/* UNIFIED 5-CHAPTER PINNED SCROLL STAGE */}
      <section id="top" ref={trackRef} className="relative h-[460vh] lg:h-[520vh]">
        <div className="vp-stage-bg sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={washRef}
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(60% 65% at 50% 55%, ${mode.accent} 0%, transparent 72%)` }}
          />

          {/* GLIDING CENTERPIECE VISUAL */}
          <div
            ref={visualRef}
            className="pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-[0_24px_60px_-20px_rgba(19,32,28,0.35)] ring-1 ring-black/10"
          >
            <img src={mode.image} alt={mode.imageAlt} className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

            <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-clinic/92 px-2.5 py-1 backdrop-blur-md sm:top-4 sm:left-4 sm:px-3">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: mode.accent }} />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-pine sm:text-[10px]">
                {mode.code} · {mode.name}
              </span>
            </div>

            {chapterIndex === 3 &&
              mode.hotspots.map((hs) => {
                const isSelected = hs.id === activeHotspot.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    data-active={isSelected}
                    onClick={() => setActiveHotspotId(hs.id)}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className="vp-hs z-20 cursor-pointer"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: mode.accent }} />
                    <span>{hs.label}</span>
                  </button>
                );
              })}

            <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between text-white sm:right-4 sm:bottom-4 sm:left-4">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 sm:text-[10px]">
                  5.0 ★ Google · Ruko Monaco Jababeka
                </div>
                <div className="text-xs font-bold sm:text-sm">{mode.badge}</div>
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[9px] backdrop-blur-md sm:text-[10px]">
                08:00–21:00
              </span>
            </div>
          </div>

          {/* CHAPTER 1: HERO */}
          <div ref={ch1Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-start px-5 pt-24 sm:px-10 lg:items-center lg:pt-16">
            <div className="max-w-xl">
              <p className="vp-eyebrow mb-2.5 sm:mb-4">{mode.heroEyebrow}</p>
              <h1 className="text-[clamp(30px,7.5vw,76px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
                {mode.heroHeadline}
              </h1>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-sage sm:mt-5 sm:text-base">
                {mode.heroLead}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8">
                <button
                  type="button"
                  onClick={() => scrollToChapter(4)}
                  className="vp-accent-bg inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-sm cursor-pointer"
                >
                  <span>{lang === "id" ? "Booking via WhatsApp" : "Book via WhatsApp"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToChapter(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-current/20 bg-clinic/90 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-current/40 sm:px-5 sm:py-3 sm:text-sm cursor-pointer"
                >
                  <span>{lang === "id" ? "Lihat spesifikasi" : "View details"}</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* CHAPTER 2: SPECS */}
          <div ref={ch2Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-10 lg:grid lg:grid-cols-12 lg:items-center lg:pt-16 lg:pb-0">
            <div className="text-center lg:hidden">
              <p className="vp-eyebrow">02 — {mode.chapter2Title}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-current/10 bg-clinic/95 p-4 backdrop-blur-md lg:hidden">
              {[...mode.specsLeft, ...mode.specsRight].map((sp) => (
                <div key={sp.label}>
                  <div className="vp-spec-dt">{sp.label}</div>
                  <div className="vp-spec-dd">{sp.value}</div>
                  <p className="mt-0.5 text-[11px] leading-snug text-sage">{sp.sub}</p>
                </div>
              ))}
            </div>

            <div className="hidden space-y-10 lg:col-span-4 lg:block lg:pr-6">
              <p className="vp-eyebrow">02 — {mode.chapter2Title}</p>
              {mode.specsLeft.map((sp) => (
                <div key={sp.label} className="border-t border-current/10 pt-5">
                  <div className="vp-spec-dt">{sp.label}</div>
                  <div className="vp-spec-dd">{sp.value}</div>
                  <p className="mt-1.5 text-sm text-sage">{sp.sub}</p>
                </div>
              ))}
            </div>
            <div className="hidden lg:col-span-4 lg:block" />
            <div className="hidden space-y-10 lg:col-span-4 lg:block lg:pl-6 lg:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                VET PATROL · CARE {mode.code}
              </p>
              {mode.specsRight.map((sp) => (
                <div key={sp.label} className="border-t border-current/10 pt-5">
                  <div className="vp-spec-dt">{sp.label}</div>
                  <div className="vp-spec-dd">{sp.value}</div>
                  <p className="mt-1.5 text-sm text-sage">{sp.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CHAPTER 3: CARE PHILOSOPHY */}
          <div ref={ch3Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-center px-5 pt-16 sm:px-10">
            <div className="max-w-xl rounded-3xl bg-clinic/90 p-5 backdrop-blur-md lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
              <p className="vp-eyebrow mb-3">{mode.chapter3Eyebrow}</p>
              <h2 className="text-[clamp(26px,6vw,60px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
                {mode.chapter3Headline}
              </h2>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-sage sm:mt-5 sm:text-base">
                {mode.chapter3Body}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {mode.chapter3Pills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-current/15 bg-clinic/95 px-3 py-1 text-[11px] font-semibold sm:px-3.5 sm:py-1.5 sm:text-xs"
                  >
                    <Sparkles className="h-3 w-3 vp-accent-text" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CHAPTER 4: CARE HOTSPOTS */}
          <div ref={ch4Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-10 lg:flex-row lg:items-center lg:pt-16 lg:pb-0">
            <div className="max-w-md">
              <p className="vp-eyebrow mb-2">{mode.chapter4Eyebrow}</p>
              <h2 className="text-[clamp(22px,5vw,44px)] font-extrabold leading-[1.04] tracking-[-0.03em]">
                {mode.chapter4Headline}
              </h2>
              <p className="mt-2 hidden text-sm leading-relaxed text-sage lg:block">
                {mode.chapter4Sub}
              </p>
            </div>

            <div className="max-w-md lg:hidden">
              <div className="rounded-2xl border border-current/15 bg-clinic/95 p-4 pr-14 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] vp-accent-text">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{activeHotspot.label}</span>
                </div>
                <div className="mt-1 text-base font-bold">{activeHotspot.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-sage">{activeHotspot.detail}</p>
              </div>
            </div>

            <div className="mt-6 hidden max-w-md rounded-2xl border border-current/15 bg-clinic/95 p-5 shadow-sm lg:block">
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] vp-accent-text">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{activeHotspot.label}</span>
              </div>
              <div className="mt-1.5 text-lg font-bold">{activeHotspot.title}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-sage">{activeHotspot.detail}</p>
            </div>
          </div>

          {/* CHAPTER 5: PET TYPE SELECTOR & WHATSAPP BOOKING */}
          <div ref={ch5Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-end justify-center px-5 pb-6 sm:px-10 lg:items-center lg:justify-end lg:pt-16 lg:pb-0">
            <div className="w-full max-w-lg rounded-3xl border border-current/15 bg-clinic/95 p-5 shadow-xl backdrop-blur-md sm:p-8">
              <p className="vp-eyebrow mb-1.5">05 — {lang === "id" ? "RESERVASI ANABUL" : "PET RESERVATION"}</p>
              <h2 className="text-xl font-extrabold tracking-[-0.03em] sm:text-3xl">{mode.bookingTitle}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sage sm:text-sm">{mode.bookingNote}</p>

              {/* Pet Type Selector */}
              <div className="mt-3.5">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-sage">
                  <HeartHandshake className="h-3.5 w-3.5 vp-accent-text" />
                  <span>{lang === "id" ? "Jenis Anabul" : "Pet Category"}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {PET_TYPES.map((pt) => {
                    const active = pt.id === petType;
                    return (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setPetType(pt.id)}
                        className={`rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer ${
                          active
                            ? "border-pine bg-pine text-clinic"
                            : "border-current/15 bg-mintmist hover:border-current/35"
                        }`}
                      >
                        <div className="text-[11px] font-bold leading-tight">{pt.label}</div>
                        <div className={`mt-0.5 truncate text-[10px] ${active ? "text-white/75" : "text-sage"}`}>
                          {pt.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service Variant Selector */}
              <div className="mt-3 space-y-1.5">
                {mode.variants.map((v, idx) => {
                  const chosen = idx === selectedVariant;
                  return (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setSelectedVariant(idx)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                        chosen ? "border-pine bg-pine text-clinic" : "border-current/15 bg-mintmist hover:border-current/35"
                      }`}
                    >
                      <span className="text-xs font-bold sm:text-sm">{v.label}</span>
                      <span className={`font-mono text-[10px] sm:text-xs ${chosen ? "text-white/80" : "text-sage"}`}>
                        {v.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="vp-accent-bg inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white transition-transform hover:scale-[1.01] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{lang === "id" ? "Booking via WhatsApp" : "Book via WhatsApp"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#lokasi"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-current/20 bg-clinic px-4 py-3 text-xs font-semibold hover:border-current/45 sm:text-sm"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CHAPTER DOTS */}
          <div className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col gap-2.5 sm:right-5 sm:flex">
            {["01", "02", "03", "04", "05"].map((num, idx) => (
              <button
                key={num}
                type="button"
                onClick={() => scrollToChapter(idx)}
                aria-label={`Bab ${num}`}
                className="group flex items-center gap-2 cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    chapterIndex === idx ? "w-5 vp-accent-bg" : "w-2 bg-current/25 group-hover:bg-current/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* RICH SECTIONS: TRUST, MENU EXPLORER, 3-STEP FLOW, ILLUSTRATED FAQ */}
      <RichSections
        accent={mode.accent}
        businessName={VET_BUSINESS.name}
        ratingLabel="5.0 ★ Google · Klinik Hewan, Pet Grooming & Pet Hotel di Ruko Monaco Jababeka"
        trustHighlights={[
          { value: "5.0 ★", label: "Rating sangat memuaskan dari pet parents Jababeka" },
          { value: "08–21", label: "Buka setiap hari Senin – Minggu hingga malam" },
          { value: "4-in-1", label: "Dokter Hewan, Pet Grooming, Pet Hotel & Petshop" },
        ]}
        menuCategories={["Grooming", "Klinik", "Vaksin & Steril", "Pet Hotel"]}
        menuItems={VET_MENU}
        steps={VET_STEPS}
        faqs={VET_FAQS}
        onQuickBook={(itemName) => {
          const lower = itemName.toLowerCase();
          if (lower.includes("klinik") || lower.includes("dokter") || lower.includes("terapi")) setActiveId("clinic");
          else if (lower.includes("vaksin") || lower.includes("steril")) setActiveId("vaccine");
          else if (lower.includes("hotel") || lower.includes("petshop")) setActiveId("hotel");
          else setActiveId("grooming");
          scrollToChapter(4);
        }}
      />

      {/* EMBEDDED GOOGLE MAPS */}
      <section id="lokasi" className="border-t border-current/10 bg-clinic py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="vp-eyebrow mb-3">KLINIK &amp; LOKASI</p>
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                {VET_BUSINESS.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sage">
                {VET_BUSINESS.address}
              </p>

              <div className="mt-6 space-y-3 border-t border-current/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 vp-accent-text" />
                  <span>{VET_BUSINESS.locationShort}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 vp-accent-text" />
                  <span>{VET_BUSINESS.hours}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 vp-accent-text" />
                  <a
                    href={VET_BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-4"
                  >
                    {VET_BUSINESS.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={VET_BUSINESS.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="vp-accent-bg inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white sm:text-sm"
                >
                  <span>Buka di Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-xs font-semibold sm:text-sm"
                >
                  <span>WhatsApp Klinik</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-current/10 shadow-lg">
                <iframe
                  title="Lokasi Jababeka Vet Patrol Express Cikarang"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(VET_BUSINESS.mapsQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="h-[360px] w-full border-0 sm:h-[430px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODERN EDITORIAL FOOTER */}
      <ModernFooter
        brandWordmark={VET_BUSINESS.shortName}
        fullName={VET_BUSINESS.name}
        tagline="Klinik dokter hewan, pet grooming lembut, vaksinasi, steril & pet hotel bersih di Ruko Monaco Jababeka."
        address={VET_BUSINESS.address}
        hours={VET_BUSINESS.hours}
        ratingBadge="5.0 ★ Google · Klinik & Pet Care Jababeka"
        accent={mode.accent}
        modes={PET_MODES.map((m) => ({ id: m.id, name: m.name, badge: m.badge }))}
        onSelectMode={(id) => handleSelectMode(id as PetModeId)}
        primaryCtaLabel={lang === "id" ? "Booking WhatsApp" : "Book via WhatsApp"}
        primaryCtaHref={waUrl}
        mapsHref={VET_BUSINESS.mapsLink}
        contactLabel={`WhatsApp ${VET_BUSINESS.whatsappDisplay}`}
        lang={lang}
      />

      {/* BOTTOM-SHEET MODE SWITCHER */}
      <ModeBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={lang === "id" ? "PILIH LAYANAN ANABUL" : "CHOOSE PET CARE MODE"}
        items={switcherItems}
        activeId={activeId}
        onSelect={(id) => handleSelectMode(id as PetModeId)}
      />

      {/* MODERN AI MASCOT CHATBOT */}
      <DummyChatbot
        lang={lang}
        config={{
          studioName: VET_BUSINESS.name,
          location: VET_BUSINESS.locationShort,
          hours: VET_BUSINESS.hours,
          whatsappDisplay: VET_BUSINESS.whatsappDisplay,
          whatsappHref: VET_BUSINESS.whatsappHref,
          accent: mode.accent,
          quickPrompts: [
            { id: "Jam buka & alamat", en: "Hours & location" },
            { id: "Grooming obat jamur", en: "Medicated grooming" },
            { id: "Syarat Pet Hotel", en: "Pet hotel requirements" },
          ],
          replyBuilder: (input, currentLang) => {
            const q = input.toLowerCase();
            if (q.includes("jam") || q.includes("alamat") || q.includes("lokasi") || q.includes("hours") || q.includes("location")) {
              return currentLang === "id"
                ? `Kami berada di ${VET_BUSINESS.address}. Buka setiap hari Senin – Minggu pukul 08:00 – 21:00 WIB.`
                : `Find us at ${VET_BUSINESS.address}. Open daily Monday – Sunday from 08:00 to 21:00 WIB.`;
            }
            if (q.includes("jamur") || q.includes("kutu") || q.includes("grooming") || q.includes("medicated")) {
              return currentLang === "id"
                ? "Tersedia Grooming Sehat maupun Grooming Obat (anti-jamur/anti-kutu) di bawah pengawasan dokter hewan. Booking slot via WA +62 857-7791-1026."
                : "We offer both Wellness Grooming and Vet-Supervised Medicated Grooming for fleas/fungus. Book via WhatsApp +62 857-7791-1026.";
            }
            if (q.includes("hotel") || q.includes("titip") || q.includes("syarat")) {
              return currentLang === "id"
                ? "Syarat Pet Hotel: anabul dalam kondisi sehat dan bebas penyakit menular (disarankan sudah vaksin). Selama menginap, Anda mendapat update foto/video harian!"
                : "For Pet Hotel boarding, pets must be healthy and free of contagious conditions (vaccinated recommended). Daily photo/video updates are included!";
            }
            return currentLang === "id"
              ? "Jababeka Vet Patrol Express melayani Klinik Dokter Hewan, Pet Grooming, Vaksinasi & Steril, serta Pet Hotel di Ruko Monaco Jababeka. Ada keluhan atau mau booking?"
              : "Jababeka Vet Patrol Express offers Veterinary Clinic, Pet Grooming, Vaccines & Spay/Neuter, and Pet Hotel at Ruko Monaco Jababeka. How can we help your pet?";
          },
        }}
      />
    </div>
  );
}
