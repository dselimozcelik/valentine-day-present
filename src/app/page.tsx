"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

const PHOTOS = [
  { src: "/photos/photo1.png", caption: "Seninle her an büyülü" },
  { src: "/photos/photo2.png", caption: "Mutluluğum seninle başlıyor" },
  { src: "/photos/photo3.png", caption: "Yanında olmak, evim olmak" },
  { src: "/photos/photo4.png", caption: "Seninle bir ömür yetmez" },
  { src: "/photos/photo5.png", caption: "Hayallerim hep seninle" },
  { src: "/photos/photo6.png", caption: "Sonsuza kadar seninle" },
];

const PETALS = [
  { id: 0, left: "7%", size: "6px", duration: "16s", delay: "0s", drift: "30px", spin: "200deg", peakOpacity: 0.25, color: "rgba(196,161,148,0.35)" },
  { id: 1, left: "18%", size: "9px", duration: "19s", delay: "3s", drift: "-25px", spin: "-160deg", peakOpacity: 0.2, color: "rgba(184,149,106,0.25)" },
  { id: 2, left: "28%", size: "5px", duration: "14s", delay: "7s", drift: "40px", spin: "240deg", peakOpacity: 0.3, color: "rgba(232,213,206,0.4)" },
  { id: 3, left: "40%", size: "8px", duration: "21s", delay: "1s", drift: "-18px", spin: "-130deg", peakOpacity: 0.18, color: "rgba(196,161,148,0.3)" },
  { id: 4, left: "52%", size: "4px", duration: "15s", delay: "9s", drift: "22px", spin: "280deg", peakOpacity: 0.35, color: "rgba(212,184,150,0.3)" },
  { id: 5, left: "63%", size: "7px", duration: "18s", delay: "4s", drift: "-35px", spin: "-190deg", peakOpacity: 0.22, color: "rgba(232,213,206,0.35)" },
  { id: 6, left: "74%", size: "10px", duration: "22s", delay: "6s", drift: "28px", spin: "150deg", peakOpacity: 0.15, color: "rgba(196,161,148,0.25)" },
  { id: 7, left: "85%", size: "5px", duration: "16s", delay: "2s", drift: "-20px", spin: "-220deg", peakOpacity: 0.28, color: "rgba(184,149,106,0.3)" },
  { id: 8, left: "93%", size: "7px", duration: "20s", delay: "8s", drift: "15px", spin: "170deg", peakOpacity: 0.2, color: "rgba(232,213,206,0.3)" },
  { id: 9, left: "35%", size: "4px", duration: "17s", delay: "5s", drift: "-30px", spin: "-250deg", peakOpacity: 0.32, color: "rgba(196,161,148,0.35)" },
  { id: 10, left: "58%", size: "6px", duration: "13s", delay: "10s", drift: "35px", spin: "210deg", peakOpacity: 0.2, color: "rgba(212,184,150,0.25)" },
];

const BURST = [
  { id: 0, tx: "110px", ty: "5px", size: "16px", color: "var(--color-rose)" },
  { id: 1, tx: "78px", ty: "68px", size: "13px", color: "var(--color-gold-light)" },
  { id: 2, tx: "5px", ty: "100px", size: "18px", color: "var(--color-blush)" },
  { id: 3, tx: "-72px", ty: "72px", size: "11px", color: "var(--color-wine)" },
  { id: 4, tx: "-105px", ty: "0px", size: "15px", color: "var(--color-rose)" },
  { id: 5, tx: "-75px", ty: "-65px", size: "17px", color: "var(--color-gold)" },
  { id: 6, tx: "0px", ty: "-98px", size: "14px", color: "var(--color-blush)" },
  { id: 7, tx: "72px", ty: "-72px", size: "16px", color: "var(--color-wine)" },
  { id: 8, tx: "120px", ty: "40px", size: "10px", color: "var(--color-gold-light)" },
  { id: 9, tx: "-45px", ty: "115px", size: "19px", color: "var(--color-rose)" },
  { id: 10, tx: "-115px", ty: "-40px", size: "12px", color: "var(--color-blush)" },
  { id: 11, tx: "50px", ty: "-108px", size: "15px", color: "var(--color-gold)" },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [closingVisible, setClosingVisible] = useState(false);
  const [burstTriggered, setBurstTriggered] = useState(false);
  const closingRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isPausedRef = useRef(false);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % PHOTOS.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length);
  }, []);

  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      if (!isPausedRef.current) {
        setCurrent((prev) => (prev + 1) % PHOTOS.length);
      }
    }, 5000);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === closingRef.current) {
              setClosingVisible(true);
              if (!burstTriggered) setBurstTriggered(true);
            }
            if (entry.target.classList.contains("reveal") || entry.target.classList.contains("reveal-scale")) {
              entry.target.classList.add("visible");
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    if (closingRef.current) observer.observe(closingRef.current);
    document.querySelectorAll(".reveal, .reveal-scale").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [burstTriggered]);

  const getCardClass = (index: number) => {
    if (index === current) return "is-active";
    const prev = (current - 1 + PHOTOS.length) % PHOTOS.length;
    const next = (current + 1) % PHOTOS.length;
    if (index === prev) return "is-prev";
    if (index === next) return "is-next";
    return "";
  };

  return (
    <>
      {/* Grain texture */}
      <div className="grain-overlay" />

      {/* Floating petals */}
      <div className="floating-petals">
        {PETALS.map((p) => (
          <div
            key={p.id}
            className="petal"
            style={{
              left: p.left,
              ["--size" as string]: p.size,
              ["--duration" as string]: p.duration,
              ["--delay" as string]: p.delay,
              ["--drift" as string]: p.drift,
              ["--spin" as string]: p.spin,
              ["--peak-opacity" as string]: p.peakOpacity,
              ["--color" as string]: p.color,
            }}
          />
        ))}
      </div>

      {/* ===== HERO ===== */}
      <section className="hero-bg relative min-h-screen flex flex-col items-center justify-center px-6 py-16 md:py-20 z-10">
        <div className="max-w-xl mx-auto text-center relative z-10">

          {/* Small ornament */}
          <div className="anim-fade-late mb-6 md:mb-8 flex justify-center">
            <span
              className="anim-shimmer"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "2rem",
                color: "var(--color-gold)",
                lineHeight: 1,
              }}
            >
              &#10047;
            </span>
          </div>

          {/* Title */}
          <h1
            className="anim-title"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 5.5vw, 3.8rem)",
              color: "var(--color-wine)",
              fontWeight: 300,
              lineHeight: 1.25,
              letterSpacing: "0.02em",
              marginBottom: "2rem",
            }}
          >
            Sana Özel Bir Şey<br />
            <span style={{ fontStyle: "italic", fontWeight: 400 }}>Hazırladım...</span>
          </h1>

          {/* Gold line */}
          <div className="ornament-line anim-line mb-12 md:mb-14" style={{ width: 0 }} />

          {/* Letter body */}
          <div
            className="anim-letter"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1.05rem, 2vw, 1.2rem)",
              color: "rgba(60, 50, 45, 0.95)",
              lineHeight: 2,
              maxWidth: "480px",
              margin: "0 auto",
              fontStyle: "italic",
              fontWeight: 500,
            }}
          >
            <p style={{ marginBottom: "2rem" }}>
              Ece,
            </p>
            <p>
              Biliyorum, bazen aradaki kilometreler sadece özlem değil, yorgunluk ve ufak tefek kırgınlıklar da getiriyor. Tartışıyoruz, bazen birbirimizi uzağın verdiği o çaresizlikle yoruyoruz ama günün sonunda yine birbirimize sığınıyoruz. Çünkü biliyorum ki kalbimiz mesafelerden çok daha büyük.
            </p>
            <p style={{ marginTop: "2rem" }}>
              Ekranın arkasından paylaştığımız her an, yan yana olacağımız o güzel günlerin birer provası gibi. Sesini duymakla yetinmek zorunda kalsam da her geçen gün seninle kuracağımız hayatın hayaline daha sıkı tutunuyorum. Sen benim hayatıma gelen en güzel şeysin ve bu bekleyişin sonundaki o kavuşma anı, çektiğimiz her zorluğa değecek.
            </p>
            <p style={{ marginTop: "2rem" }}>
              Seninle gelecekte kuracağımız o güzel anları, birlikte yapmayı düşlediğimiz her şeyi zihnimde her gün canlandırıyorum. Sadece hayal etmekle kalmadım, bu hayallerimizi yapay zekaya anlattım ve bizim için görselleştirmesini, geleceğimizi projekte etmesini istedim.
            </p>
            <p style={{ marginTop: "2rem" }}>
              İşte bizim yarınlarımız, birlikte yaşayacağımız o güzel hikayenin kareleri.
            </p>
          </div>

          {/* Scroll hint */}
          <div
            className="anim-fade-late mt-20 md:mt-24"
            style={{
              color: "var(--color-gold)",
              fontFamily: "var(--font-heading)",
              fontSize: "0.85rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ display: "inline-block", animation: "breathe 3s ease-in-out infinite" }}>
              &#8595;
            </span>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="gallery-bg relative z-10 py-16 md:py-24 lg:py-32 px-6 mt-16 md:mt-24 lg:mt-32">
        <div className="reveal text-center mb-12 md:mb-16 lg:mb-20">
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "0.75rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "1.25rem",
            }}
          >
            Yarınlarımız
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "var(--color-wine)",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            Birlikte Yaşayacağımız Anlar
          </h2>
          <div className="ornament-line mt-8" />
        </div>

        <div
          className="carousel-wrapper"
          onMouseEnter={() => (isPausedRef.current = true)}
          onMouseLeave={() => (isPausedRef.current = false)}
        >
          <div className="carousel-stage">
            {PHOTOS.map((photo, i) => (
              <div key={i} className={`carousel-card ${getCardClass(i)}`}>
                <div className="polaroid">
                  <div className="polaroid-image">
                    <Image
                      src={photo.src}
                      alt={photo.caption}
                      width={2400}
                      height={1792}
                      sizes="(max-width: 640px) 90vw, 640px"
                      className="w-full h-full object-cover"
                      loading={i === 0 ? "eager" : "lazy"}
                      priority={i === 0}
                    />
                  </div>
                  <p
                    className="text-center mt-4 md:mt-5"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                      color: "var(--color-ink-light)",
                    }}
                  >
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 md:gap-8 mt-12 md:mt-14">
            <button className="carousel-nav" onClick={goPrev} aria-label="Önceki fotoğraf">
              &#8249;
            </button>

            <div className="flex gap-2.5 md:gap-3 items-center">
              {PHOTOS.map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot ${i === current ? "is-active" : ""}`}
                  onClick={() => goTo(i)}
                  aria-label={`Fotoğraf ${i + 1}`}
                />
              ))}
            </div>

            <button className="carousel-nav" onClick={goNext} aria-label="Sonraki fotoğraf">
              &#8250;
            </button>
          </div>

          {/* Photo counter */}
          <p
            className="text-center mt-5"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "var(--color-rose)",
              textTransform: "uppercase",
            }}
          >
            {current + 1} / {PHOTOS.length}
          </p>
        </div>
      </section>

      {/* ===== CLOSING ===== */}
      <section
        ref={closingRef}
        className="closing-bg relative z-10 flex flex-col items-center px-6 py-20 md:py-32 lg:py-40 mt-16 md:mt-24 lg:mt-32"
      >
        {/* Heart burst */}
        {burstTriggered && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {BURST.map((h) => (
              <span
                key={h.id}
                className="burst-heart"
                style={{
                  ["--tx" as string]: h.tx,
                  ["--ty" as string]: h.ty,
                  ["--size" as string]: h.size,
                  ["--color" as string]: h.color,
                }}
              >
                &#10047;
              </span>
            ))}
          </div>
        )}

        <div className="relative z-10 text-center">
          {/* Ornament above */}
          <div
            className={`reveal ${closingVisible ? "visible" : ""} mb-10 md:mb-12`}
            style={{ transitionDelay: "0s" }}
          >
            <div className="ornament-line" />
          </div>

          <h2
            className={`reveal-scale ${closingVisible ? "visible" : ""}`}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(3.5rem, 12vw, 7rem)",
              color: "var(--color-wine)",
              lineHeight: 1.1,
              marginBottom: "2.5rem",
              textShadow: "0 2px 30px rgba(107, 45, 62, 0.1)",
            }}
          >
            Seni Seviyorum
          </h2>

          <p
            className={`reveal ${closingVisible ? "visible" : ""}`}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              color: "var(--color-ink-light)",
              fontStyle: "italic",
              transitionDelay: "0.3s",
            }}
          >
            Her şeye rağmen, her zaman.
          </p>

          <div
            className={`reveal ${closingVisible ? "visible" : ""} mt-8 md:mt-10`}
            style={{ transitionDelay: "0.5s" }}
          >
            <span
              className="anim-shimmer inline-block"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.6rem",
                color: "var(--color-gold)",
              }}
            >
              &#10047;
            </span>
          </div>

          <p
            className={`reveal ${closingVisible ? "visible" : ""}`}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "0.7rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(139, 84, 92, 0.85)",
              marginTop: "3.5rem",
              transitionDelay: "0.7s",
              fontWeight: 500,
            }}
          >
            Senin için, sevgiyle hazırlandı
          </p>
        </div>
      </section>
    </>
  );
}
