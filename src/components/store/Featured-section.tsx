"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Flame, Sparkles, ShieldCheck } from "lucide-react";

const SLIDES = [
  {
    id: 1,
    title: "GRAND THEFT AUTO VI",
    badge: "Précommande Exclusive",
    subtitle: "Retournez à Vice City. Réservez votre clé dès maintenant au meilleur prix en Tunisie.",
    buttonText: "Précommander Now",
    buttonLink: "/?category=games",
    badgeColor: "bg-pink-500/20 text-pink-400 border-pink-500/40",
    accentColor: "text-pink-400",
    buttonBg: "bg-pink-500 hover:bg-pink-400 text-zinc-950",
    image: "https://www.rockstargames.com/VI/_next/static/media/Jason_and_Lucia_02_ultrawide.09dke7w7_v~z_.jpg",
  },
  {
    id: 2,
    title: "EA SPORTS FC 27",
    badge: "Livraison Instantanée",
    subtitle: "Crédits FC 27 & Packs Ultime disponibles avec paiement rapide D17.",
    buttonText: "Acheter Coins",
    buttonLink: "/?category=fc_coins",
    badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/40",
    accentColor: "text-cyan-400",
    buttonBg: "bg-cyan-400 hover:bg-cyan-300 text-zinc-950",
    image: "https://images.ctfassets.net/prqegxp3v2au/nlYRtBqLkJhIFOD6Xf0Pr/6044c4010b04ec912e0d3e3059cc02f1/GMS-FC27-Banner-Mobile.png?fm=webp&q=80",
  },
  {
    id: 3,
    title: "MEGA SALES JUSQU'À -75%",
    badge: "Offre Limitée",
    subtitle: "Profitez des plus réductions exceptionnelles sur toutes les cartes PSN & clés Steam.",
    buttonText: "Voir les Offres",
    buttonLink: "/?tag=PROMO",
    badgeColor: "bg-orange-500/20 text-orange-400 border-orange-500/40",
    accentColor: "text-orange-400",
    buttonBg: "bg-orange-500 hover:bg-orange-400 text-zinc-950",
    image: "https://tldr.games/_astro/crimson-desert-banner_21xyK3.webp",
  },
];

export function FeaturedSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section className="relative w-full h-[480px] md:h-[580px] bg-zinc-950 overflow-hidden">
      {SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Full-width Background Image */}
            <div
              className={`absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
              style={{ backgroundImage: `url('${slide.image}')` }}
            />

            {/* Dark Vignette & Gradient Overlay for Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/30" />

            {/* Text Overlay Container */}
            <div className="relative h-full mx-auto max-w-7xl px-6 md:px-12 flex flex-col justify-center items-start">
              <div className="max-w-2xl">
                
                {/* Promo Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-black text-xs uppercase tracking-wider border ${slide.badgeColor}`}>
                    <Sparkles className="h-3.5 w-3.5" />
                    {slide.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-700 text-zinc-300 font-bold text-xs">
                    <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                    Garanti 100%
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase leading-none mb-4 drop-shadow-md">
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg text-zinc-300 font-medium mb-8 max-w-xl leading-relaxed drop-shadow">
                  {slide.subtitle}
                </p>

                {/* Action CTA Button */}
                <Link href={slide.buttonLink}>
                  <button className={`flex items-center gap-3 px-8 py-4 rounded-xl font-black text-base uppercase tracking-wider shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${slide.buttonBg}`}>
                    <span>{slide.buttonText}</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </Link>

              </div>
            </div>
          </div>
        );
      })}

      {/* Slide Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-950/60 border border-zinc-800 text-white hover:bg-cyan-500 hover:text-zinc-950 hover:border-cyan-400 transition-all backdrop-blur-md"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-950/60 border border-zinc-800 text-white hover:bg-cyan-500 hover:text-zinc-950 hover:border-cyan-400 transition-all backdrop-blur-md"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Bottom Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === currentSlide ? "w-8 bg-cyan-400" : "w-2.5 bg-zinc-600 hover:bg-zinc-400"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}