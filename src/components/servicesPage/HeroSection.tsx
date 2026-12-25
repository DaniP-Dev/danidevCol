"use client";

import "./servicePage.css";
import { Link } from "@/src/i18n/navigation";
import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("Services");

  return (
    <header className="hero-background bg-brand-dynamic transition-colors duration-300 py-16 md:py-20 lg:py-24 rounded-xl overflow-hidden relative border border-[#E2E8F0] shadow-[0_12px_36px_rgba(15,23,42,0.06)]" role="banner">
      <div className="hero-text flex flex-col items-center justify-center h-full gap-5 px-6 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F172A] tracking-tight max-w-4xl">
          {t("hero.titlePrefix")} <br className="hidden md:block" />
          <span className="text-[#0F766E]">
            {t("hero.titleHighlight")}
          </span>
        </h1>
        <p className="text-lg md:text-xl font-normal text-[#475569] max-w-2xl leading-7">
          {t("hero.description")}
        </p>
        <div className="mt-4 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
          <Link href="#cta-section" className="px-6 py-3 bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold rounded-lg border border-[#0F766E] transition-colors">
            {t("hero.primaryButton")}
          </Link>
          <Link href="#beneficios" className="px-6 py-3 bg-white hover:bg-[#F8FAFC] text-[#0F172A] font-semibold rounded-lg border border-[#E2E8F0] transition-colors">
            {t("hero.secondaryButton")}
          </Link>
          <Link href="/portfolio" className="px-6 py-3 bg-white hover:bg-[#F8FAFC] text-[#0F172A] font-semibold rounded-lg border border-[#E2E8F0] transition-colors">
            {t("hero.portfolioLink")}
          </Link>
        </div>
      </div>
    </header>
  );
}
