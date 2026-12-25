import { useTranslations } from "next-intl";

export default function PhraseService() {
  const t = useTranslations("Services");

  return (
    <section className="py-10 md:py-14 px-6 max-w-[1120px] mx-auto text-center">
      <p className="text-xl md:text-2xl text-[#0F172A] font-semibold leading-relaxed mx-auto">
        {t("page.highlight")}
      </p>
    </section>
  );
}
