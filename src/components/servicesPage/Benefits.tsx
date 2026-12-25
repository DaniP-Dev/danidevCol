"use client";

import { useTranslations } from "next-intl";

export default function Benefits() {
    const t = useTranslations("Services");

    return (
        <section id="beneficios" className="py-16 md:py-24 px-6 flex flex-col items-center max-w-[1120px] mx-auto w-full">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-[#0F172A] tracking-tight">
              {t("benefits.title")}
            </h2>
            <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 w-full">
                <li className="floating-card relative bg-white dark:bg-[#111827] rounded-xl border border-[#E2E8F0] dark:border-[#334155] p-8 flex flex-col items-start before:absolute before:left-8 before:right-8 before:top-0 before:h-1 before:rounded-b-full before:bg-[#0F766E]">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xl mb-5" aria-hidden="true">
                      🚀
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-[#0F172A]">{t("benefits.items.custom.title")}</h3>
                    <p className="text-[#475569] text-base leading-relaxed">
                      {t("benefits.items.custom.description")}
                    </p>
                </li>
                <li className="floating-card relative bg-white dark:bg-[#111827] rounded-xl border border-[#E2E8F0] dark:border-[#334155] p-8 flex flex-col items-start before:absolute before:left-8 before:right-8 before:top-0 before:h-1 before:rounded-b-full before:bg-[#0F766E]">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xl mb-5" aria-hidden="true">
                      💡
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-[#0F172A]">{t("benefits.items.innovation.title")}</h3>
                    <p className="text-[#475569] text-base leading-relaxed">
                      {t("benefits.items.innovation.description")}
                    </p>
                </li>
                <li className="floating-card relative bg-white dark:bg-[#111827] rounded-xl border border-[#E2E8F0] dark:border-[#334155] p-8 flex flex-col items-start before:absolute before:left-8 before:right-8 before:top-0 before:h-1 before:rounded-b-full before:bg-[#0F766E]">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xl mb-5" aria-hidden="true">
                      🤝
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-[#0F172A]">{t("benefits.items.support.title")}</h3>
                    <p className="text-[#475569] text-base leading-relaxed">
                      {t("benefits.items.support.description")}
                    </p>
                </li>
            </ul>
        </section>
    );
}