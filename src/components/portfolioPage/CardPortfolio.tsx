"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface CardPortfolioProps {
  id: number;
  name: string;
  description: string;
  image?: string;
  isTrending?: boolean;
  priority?: boolean;
  onOpenModal: (projectId: number) => void;
}

const CardPortfolio = ({
  id,
  name,
  description,
  image = "/docs/images/blog/image-1.jpg",
  isTrending = false,
  priority = false,
  onOpenModal,
}: CardPortfolioProps) => {
  const t = useTranslations("PortfolioPage");

  return (
    <div
      onClick={() => onOpenModal(id)}
      className="floating-card group block w-full overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] cursor-pointer"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenModal(id);
        }}
        className="block w-full overflow-hidden border-b border-[#E2E8F0]"
        aria-label={t("labels.viewMore")}
      >
        <Image
          className="object-cover"
          src={image}
          alt={`Portafolio de danidevcol: ${name}`}
          width={600}
          height={340}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          priority={priority}
          loading={priority ? undefined : "lazy"}
          quality={80}
        />
      </button>
      <div className="p-8">
        {isTrending && (
          null
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenModal(id);
          }}
          className="block w-full text-left"
          aria-label={`${t("labels.viewMore")}: ${name}`}
        >
          <h5 className="mb-3 text-xl font-semibold tracking-tight text-[#0F172A]">
            {name}
          </h5>
        </button>
        <p className="mb-6 text-[#475569] leading-relaxed line-clamp-3">{description}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenModal(id);
          }}
          className="inline-flex items-center rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] focus:outline-none"
        >
          {t("labels.viewMore")}
          <svg
            className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 12H5m14 0-4 4m4-4-4-4"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CardPortfolio;
