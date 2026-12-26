"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";

const noSubscribe = () => () => {};

export default function Page() {
  const [filter, setFilter] = useState("all");
  const [sent, setSent] = useState(false);

  const year = useSyncExternalStore(
    noSubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    items.forEach((el) => {
      el.dataset.reveal = "wait";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <div className="bg-asphalt-obsidian text-crisp-white font-body antialiased min-h-screen flex flex-col">
      <header className="w-full bg-asphalt-obsidian/90 backdrop-blur-md border-b border-tarmac-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 min-h-[72px] flex flex-wrap items-center justify-between gap-4 py-3">
          <a
            href="#top"
            className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-performance-crimson"
          >
            <img
              src="/images/logo.WebP"
              alt="King's J Motors Limited Crest"
              className="w-10 h-10 rounded-full object-cover border border-tarmac-border bg-crisp-white shrink-0"
            />
            <span className="font-display text-xl sm:text-card-title uppercase tracking-wider sm:tracking-widest text-crisp-white">
              KING&apos;S J MOTORS
            </span>
          </a>
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            <a
              href="#showroom"
              className="font-mono text-telemetry uppercase text-crisp-white hover:text-performance-crimson transition-colors"
            >
              SHOWROOM
            </a>
            <a
              href="#specs"
              className="font-mono text-telemetry uppercase text-muted-silver hover:text-crisp-white transition-colors"
            >
              SPECS
            </a>
            <a
              href="#direct-import"
              className="font-mono text-telemetry uppercase text-muted-silver hover:text-crisp-white transition-colors"
            >
              DIRECT IMPORT
            </a>
            <a
              href="#contact"
              className="font-mono text-telemetry uppercase text-muted-silver hover:text-crisp-white transition-colors"
            >
              CONTACT
            </a>
          </nav>
          <div className="flex items-center gap-5">
            <a
              href="tel:+254116300729"
              className="hidden sm:inline-block font-mono text-telemetry text-crisp-white tabular-nums hover:text-performance-crimson transition-colors"
            >
              0116 300 729
            </a>
            <a
              href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20would%20like%20to%20book%20a%20test%20drive%20at%20King's%20J%20Motors."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-block bg-performance-crimson text-crisp-white font-mono text-telemetry uppercase px-5 py-3 hover:bg-crisp-white hover:text-asphalt-obsidian transition-colors"
            >
              BOOK A TEST DRIVE
            </a>
          </div>
        </div>
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden flex justify-between px-4 border-t border-tarmac-border font-mono text-telemetry uppercase text-muted-silver"
        >
          <a href="#showroom" className="py-3">
            SHOWROOM
          </a>
          <a href="#specs" className="py-3">
            SPECS
          </a>
          <a href="#direct-import" className="py-3">
            IMPORT
          </a>
          <a href="#contact" className="py-3">
            CONTACT
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1">
        <section className="relative w-full min-h-[560px] sm:min-h-[640px] lg:min-h-[700px] flex items-end overflow-hidden border-b border-tarmac-border">
          <img
            src="/images/hero.WebP"
            alt="Dark blue Mercedes-Benz E200 AMG Line front-on view"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt-obsidian via-asphalt-obsidian/65 to-asphalt-obsidian/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-asphalt-obsidian/90 via-asphalt-obsidian/45 to-transparent" />
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl flex flex-col gap-5">
              <h1 className="font-display text-hero-mobile md:text-hero uppercase text-crisp-white">
                FIND YOUR NEXT RIDE.
                <br />
                SEE THE PRICE NOW.
              </h1>
              <p className="font-body text-body-lg text-muted-silver max-w-xl">
                Foreign used cars, Grade 4.5+. Pick the one you like and John
                Benson, our founder, will hand it over to you himself.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#showroom"
                  className="bg-performance-crimson text-crisp-white font-mono text-telemetry uppercase px-6 py-3.5 hover:bg-crisp-white hover:text-asphalt-obsidian transition-colors"
                >
                  SEE OUR CARS →
                </a>
                <a
                  href="#direct-import"
                  className="border border-crisp-white text-crisp-white bg-asphalt-obsidian/60 font-mono text-telemetry uppercase px-6 py-3.5 hover:bg-crisp-white hover:text-asphalt-obsidian transition-colors"
                >
                  WE’LL IMPORT IT FOR YOU
                </a>
              </div>
            </div>
            <div className="bg-asphalt-obsidian/85 border border-tarmac-border px-5 py-3.5 self-start lg:self-end">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-telemetry uppercase text-crisp-white tabular-nums">
                <span>5 CARS READY</span>
                <span className="text-crimson-text">|</span>
                <span>GRADE 4.5+</span>
                <span className="text-crimson-text">|</span>
                <span>2016–2021</span>
                <span className="text-crimson-text">|</span>
                <span className="text-muted-silver">
                  CALL US:{" "}
                  <span className="text-crisp-white">0116 300 729</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="showroom"
          className="scroll-mt-28 md:scroll-mt-20 w-full py-12 sm:py-20 lg:py-24 bg-crisp-white"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              data-reveal=""
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-light-border mb-12"
            >
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-section-title uppercase text-asphalt-obsidian">
                  TAKE A LOOK.
                </h2>
              </div>
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter Showroom Inventory"
              >
                <button
                  type="button"
                  data-filter="all"
                  onClick={() => setFilter("all")}
                  className={
                    filter === "all"
                      ? "filter-tab bg-performance-crimson text-crisp-white font-mono text-telemetry uppercase px-4 py-2 border border-performance-crimson transition-colors"
                      : "filter-tab bg-crisp-white text-light-muted font-mono text-telemetry uppercase px-4 py-2 border border-light-border hover:text-asphalt-obsidian transition-colors"
                  }
                >
                  ALL CARS (05)
                </button>
                <button
                  type="button"
                  data-filter="suv"
                  onClick={() => setFilter("suv")}
                  className={
                    filter === "suv"
                      ? "filter-tab bg-performance-crimson text-crisp-white font-mono text-telemetry uppercase px-4 py-2 border border-performance-crimson transition-colors"
                      : "filter-tab bg-crisp-white text-light-muted font-mono text-telemetry uppercase px-4 py-2 border border-light-border hover:text-asphalt-obsidian transition-colors"
                  }
                >
                  4WD &amp; ALLTRACK (02)
                </button>
                <button
                  type="button"
                  data-filter="amg"
                  onClick={() => setFilter("amg")}
                  className={
                    filter === "amg"
                      ? "filter-tab bg-performance-crimson text-crisp-white font-mono text-telemetry uppercase px-4 py-2 border border-performance-crimson transition-colors"
                      : "filter-tab bg-crisp-white text-light-muted font-mono text-telemetry uppercase px-4 py-2 border border-light-border hover:text-asphalt-obsidian transition-colors"
                  }
                >
                  AMG LINE (03)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1: 2021 Toyota Prado TX-L */}
              <article
                data-reveal=""
                hidden={filter !== "all" && filter !== "suv"}
                data-category="suv"
                className="showroom-card bg-crisp-white border border-light-border flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-light-border bg-cool-gray">
                    <img
                      src="/images/prado.WebP"
                      alt="2021 Toyota Prado TX-L in Pearl White"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 bg-deep-navy px-2.5 py-1 font-mono text-telemetry uppercase text-crisp-white">
                      GRADE 4.5+
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-card-title uppercase text-asphalt-obsidian">
                        2021 Toyota Prado TX-L
                      </h3>
                      <p className="font-mono text-price text-performance-crimson tabular-nums">
                        KSH 6,850,000
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink tabular-nums">
                        58,000 KM
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        2700CC PETROL
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        4WD AUTO
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        7-SEATER · SUNROOF
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <a
                    href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20am%20interested%20in%20the%202021%20Toyota%20Prado%20TX-L%20(KSH%206%2C850%2C000)."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-deep-navy text-crisp-white font-mono text-telemetry uppercase py-3 hover:bg-performance-crimson transition-colors"
                  >
                    I WANT THIS ONE →
                  </a>
                </div>
              </article>

              {/* Card 2: 2018 Mercedes-Benz E200 AMG Line */}
              <article
                data-reveal=""
                hidden={filter !== "all" && filter !== "amg"}
                data-category="amg"
                className="showroom-card bg-crisp-white border border-light-border flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-light-border bg-cool-gray">
                    <img
                      src="/images/mercedes_white.WebP"
                      alt="2018 Mercedes-Benz E200 AMG Line in Polar White"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 bg-deep-navy px-2.5 py-1 font-mono text-telemetry uppercase text-crisp-white">
                      GRADE 4.5
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-card-title uppercase text-asphalt-obsidian">
                        2018 Mercedes-Benz E200 AMG Line
                      </h3>
                      <p className="font-mono text-price text-performance-crimson tabular-nums">
                        KSH 4,650,000
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink tabular-nums">
                        78,000 KM
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        POLAR WHITE
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        AMG LINE
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        PANORAMIC ROOF
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <a
                    href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20am%20interested%20in%20the%202018%20Mercedes-Benz%20E200%20AMG%20Line%20(KSH%204%2C650%2C000)."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-deep-navy text-crisp-white font-mono text-telemetry uppercase py-3 hover:bg-performance-crimson transition-colors"
                  >
                    I WANT THIS ONE →
                  </a>
                </div>
              </article>

              {/* Card 3: 2016 Mercedes-Benz E200 AMG Line */}
              <article
                data-reveal=""
                hidden={filter !== "all" && filter !== "amg"}
                data-category="amg"
                className="showroom-card bg-crisp-white border border-light-border flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-light-border bg-cool-gray">
                    <img
                      src="/images/mercedes_black.WebP"
                      alt="2016 Mercedes-Benz E200 AMG Line in Dark Blue"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 bg-deep-navy px-2.5 py-1 font-mono text-telemetry uppercase text-crisp-white">
                      GRADE 4.5+
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-card-title uppercase text-asphalt-obsidian">
                        2016 Mercedes-Benz E200 AMG Line
                      </h3>
                      <p className="font-mono text-price text-performance-crimson tabular-nums">
                        KSH 3,850,000
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink tabular-nums">
                        128,000 KM
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        DARK BLUE
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        AMBIENT LIGHT
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        PANORAMIC ROOF
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <a
                    href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20am%20interested%20in%20the%202016%20Mercedes-Benz%20E200%20AMG%20Line%20(KSH%203%2C850%2C000)."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-deep-navy text-crisp-white font-mono text-telemetry uppercase py-3 hover:bg-performance-crimson transition-colors"
                  >
                    I WANT THIS ONE →
                  </a>
                </div>
              </article>

              {/* Card 4: 2018 Mercedes-Benz A180 AMG Line */}
              <article
                data-reveal=""
                hidden={filter !== "all" && filter !== "amg"}
                data-category="amg"
                className="showroom-card bg-crisp-white border border-light-border flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-light-border bg-cool-gray">
                    <img
                      src="/images/hatchback.WebP"
                      alt="2018 Mercedes-Benz A180 AMG Line in Metallic Silver"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 bg-deep-navy px-2.5 py-1 font-mono text-telemetry uppercase text-crisp-white">
                      GRADE 4.5+
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-card-title uppercase text-asphalt-obsidian">
                        2018 Mercedes-Benz A180 AMG Line
                      </h3>
                      <p className="font-mono text-price text-performance-crimson tabular-nums">
                        KSH 2,680,000
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        1400CC AUTO
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        SILVER
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        360° CAMERA
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        DIGITAL CLUSTER
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <a
                    href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20am%20interested%20in%20the%202018%20Mercedes-Benz%20A180%20AMG%20Line%20(KSH%202%2C680%2C000)."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-deep-navy text-crisp-white font-mono text-telemetry uppercase py-3 hover:bg-performance-crimson transition-colors"
                  >
                    I WANT THIS ONE →
                  </a>
                </div>
              </article>

              {/* Card 5: 2016 VW Passat Alltrack 4Motion */}
              <article
                data-reveal=""
                hidden={filter !== "all" && filter !== "suv"}
                data-category="suv"
                className="showroom-card bg-crisp-white border border-light-border flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-light-border bg-cool-gray">
                    <img
                      src="/images/golf.WebP"
                      alt="2016 VW Passat Alltrack 4Motion in Black"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 bg-deep-navy px-2.5 py-1 font-mono text-telemetry uppercase text-crisp-white">
                      GRADE 4.5+
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-card-title uppercase text-asphalt-obsidian">
                        2016 VW Passat Alltrack 4Motion
                      </h3>
                      <p className="font-mono text-price text-performance-crimson tabular-nums">
                        KSH 1,790,000
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink tabular-nums">
                        67,000 KM
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        2.0 TSI PETROL
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        BLACK · LEATHER
                      </div>
                      <div className="bg-cool-gray px-3 py-2 font-mono text-telemetry text-slate-ink">
                        4MOTION AWD
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <a
                    href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20am%20interested%20in%20the%202016%20VW%20Passat%20Alltrack%204Motion%20(KSH%201%2C790%2C000)."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-deep-navy text-crisp-white font-mono text-telemetry uppercase py-3 hover:bg-performance-crimson transition-colors"
                  >
                    I WANT THIS ONE →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          id="specs"
          className="scroll-mt-28 md:scroll-mt-20 w-full bg-deep-navy border-y border-tarmac-border"
        >
          <div className="h-1.5 w-full racing-stripe" />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              <div
                data-reveal=""
                className="flex flex-col gap-3 border-l-2 border-performance-crimson pl-5"
              >
                <span className="font-display text-section-title text-crimson-text tabular-nums">
                  01
                </span>
                <h3 className="font-display text-card-title uppercase text-crisp-white">
                  No “DM for Price”
                </h3>
                <p className="font-body text-body-md text-muted-silver">
                  Every car shows its price in shillings.
                </p>
              </div>

              <div
                data-reveal=""
                className="flex flex-col gap-3 border-l-2 border-performance-crimson pl-5"
              >
                <span className="font-display text-section-title text-crimson-text tabular-nums">
                  02
                </span>
                <h3 className="font-display text-card-title uppercase text-crisp-white">
                  Know What You’re Buying
                </h3>
                <p className="font-body text-body-md text-muted-silver">
                  We check mileage and history before the car arrives.
                </p>
              </div>

              <div
                data-reveal=""
                className="flex flex-col gap-3 border-l-2 border-performance-crimson pl-5"
              >
                <span className="font-display text-section-title text-crimson-text tabular-nums">
                  03
                </span>
                <h3 className="font-display text-card-title uppercase text-crisp-white">
                  Talk To The Boss
                </h3>
                <p className="font-body text-body-md text-muted-silver">
                  You deal with John Benson himself on 0116 300 729.
                </p>
              </div>

              <div
                data-reveal=""
                className="flex flex-col gap-3 border-l-2 border-performance-crimson pl-5"
              >
                <span className="font-display text-section-title text-crimson-text tabular-nums">
                  04
                </span>
                <h3 className="font-display text-card-title uppercase text-crisp-white">
                  Pay Your Way
                </h3>
                <p className="font-body text-body-md text-muted-silver">
                  Get bank financing, or trade in your current car.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="direct-import"
          className="scroll-mt-28 md:scroll-mt-20 w-full py-16 bg-crisp-white"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              data-reveal=""
              className="bg-crisp-white border border-light-border p-6 lg:p-8 flex flex-col gap-6"
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-card-title uppercase text-asphalt-obsidian">
                  Tell us the car you want and we’ll import it for you.
                </h2>
              </div>
              <form
                id="spec-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
              >
                <div className="md:col-span-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-telemetry uppercase text-light-muted">
                      Which car?
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 2021 Mercedes C200 AMG"
                      className="w-full bg-crisp-white border border-light-border text-asphalt-obsidian placeholder:text-light-muted font-body text-base md:text-body-md px-4 py-3 focus:border-performance-crimson focus:ring-0"
                    />
                  </label>
                </div>
                <div className="md:col-span-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-telemetry uppercase text-light-muted">
                      Your budget (KES)
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 4,800,000"
                      className="w-full bg-crisp-white border border-light-border text-asphalt-obsidian placeholder:text-light-muted font-body text-base md:text-body-md px-4 py-3 focus:border-performance-crimson focus:ring-0 tabular-nums"
                    />
                  </label>
                </div>
                <div className="md:col-span-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-telemetry uppercase text-light-muted">
                      Your WhatsApp
                    </span>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      placeholder="0712 345 678"
                      className="w-full bg-crisp-white border border-light-border text-asphalt-obsidian placeholder:text-light-muted font-body text-base md:text-body-md px-4 py-3 focus:border-performance-crimson focus:ring-0 tabular-nums"
                    />
                  </label>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full bg-performance-crimson text-crisp-white font-mono text-telemetry uppercase py-3.5 px-5 hover:bg-asphalt-obsidian hover:text-crisp-white transition-colors"
                  >
                    SEND REQUEST
                  </button>
                </div>
              </form>
              <p
                id="spec-confirmation"
                hidden={!sent}
                className="font-mono text-telemetry uppercase text-asphalt-obsidian border-t border-light-border pt-4"
              >
                THANKS! JOHN BENSON WILL GET BACK TO YOU ON WHATSAPP.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="scroll-mt-28 md:scroll-mt-20 w-full bg-deep-asphalt border-t-4 border-performance-crimson pt-16 pb-32 md:pb-8 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-12">
          <div
            data-reveal=""
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-5 flex flex-col gap-6 items-start">
              <h2 className="font-display text-section-title uppercase text-crisp-white">
                READY WHEN YOU ARE.
              </h2>
              <a
                href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20am%20ready%20to%20book%20a%20viewing%20at%20King's%20J%20Motors."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-performance-crimson text-crisp-white font-mono text-telemetry uppercase px-6 py-4 hover:bg-crisp-white hover:text-asphalt-obsidian transition-colors"
              >
                CHAT WITH US ON 0116 300 729 →
              </a>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-telemetry uppercase text-crimson-text">
                  SHOWROOM
                </span>
                <ul className="flex flex-col gap-2 font-mono text-telemetry uppercase text-muted-silver">
                  <li>
                    <a
                      href="#showroom"
                      className="hover:text-crisp-white transition-colors"
                    >
                      Prado TX-L
                    </a>
                  </li>
                  <li>
                    <a
                      href="#showroom"
                      className="hover:text-crisp-white transition-colors"
                    >
                      E200 AMG
                    </a>
                  </li>
                  <li>
                    <a
                      href="#showroom"
                      className="hover:text-crisp-white transition-colors"
                    >
                      A180 AMG
                    </a>
                  </li>
                  <li>
                    <a
                      href="#showroom"
                      className="hover:text-crisp-white transition-colors"
                    >
                      Passat Alltrack
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-mono text-telemetry uppercase text-crimson-text">
                  SERVICES
                </span>
                <ul className="flex flex-col gap-2 font-mono text-telemetry uppercase text-muted-silver">
                  <li>
                    <a
                      href="#direct-import"
                      className="hover:text-crisp-white transition-colors"
                    >
                      Direct Import
                    </a>
                  </li>
                  <li>
                    <a
                      href="#specs"
                      className="hover:text-crisp-white transition-colors"
                    >
                      Asset Finance
                    </a>
                  </li>
                  <li>
                    <a
                      href="#specs"
                      className="hover:text-crisp-white transition-colors"
                    >
                      Trade-Ins
                    </a>
                  </li>
                  <li>
                    <a
                      href="#specs"
                      className="hover:text-crisp-white transition-colors"
                    >
                      Inspection
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-mono text-telemetry uppercase text-crimson-text">
                  CONTACT
                </span>
                <ul className="flex flex-col gap-2 font-mono text-telemetry uppercase text-muted-silver">
                  <li className="text-crisp-white">
                    Founder &amp; CEO John Benson
                  </li>
                  <li>Nairobi, Kenya</li>
                  <li>
                    <a
                      href="tel:+254116300729"
                      className="text-crisp-white tabular-nums hover:text-performance-crimson transition-colors"
                    >
                      Direct Line 0116 300 729
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="w-full select-none overflow-hidden py-2">
            <p className="font-display font-extrabold uppercase text-watermark-ink text-center leading-none tracking-tight text-[13vw] xl:text-[156px]">
              KING&apos;S J MOTORS
            </p>
          </div>
          <div className="border-t border-tarmac-border pt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-telemetry uppercase text-muted-silver">
              © {year} KING&apos;S J MOTORS LIMITED · QUALITY FOREIGN USED CARS
              · NAIROBI, KENYA
            </span>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 bg-asphalt-obsidian border-t border-tarmac-border px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a
          href="tel:+254116300729"
          className="border border-crisp-white text-crisp-white text-center font-mono text-telemetry uppercase py-4"
        >
          CALL US
        </a>
        <a
          href="https://wa.me/254116300729?text=Hello%20John%2C%20I%20am%20interested%20in%20a%20car%20at%20King's%20J%20Motors."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-performance-crimson border border-performance-crimson text-crisp-white text-center font-mono text-telemetry uppercase py-4"
        >
          CHAT WITH US
        </a>
      </div>
    </div>
  );
}
