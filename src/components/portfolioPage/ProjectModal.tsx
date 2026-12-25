"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: number;
    name: string;
    description: string;
    fullDescription: string;
    technologies: string[];
    image: string;
    link: string;
    isTrending: boolean;
  } | null;
}

const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
  const t = useTranslations("PortfolioPage");

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.classList.add("project-modal-open");
    document.documentElement.classList.add("project-modal-open");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("project-modal-open");
      document.documentElement.classList.remove("project-modal-open");
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-[70] bg-[#0F172A]/35 backdrop-blur-[5px] backdrop-saturate-75"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="project-modal-card relative w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] shadow-[0_28px_80px_rgba(15,23,42,0.28)] dark:shadow-[0_32px_88px_rgba(0,0,0,0.68)]"
        >
          {/* Header */}
          <div className="relative">
            <Image
              src={project.image}
              alt={`Trabajo de danidevcol: ${project.name}`}
              className="w-full h-40 sm:h-52 md:h-64 object-cover rounded-t-lg"
              width={1200}
              height={640}
              sizes="(max-width: 768px) calc(100vw - 2rem), (max-width: 1024px) 80vw, 768px"
              loading="lazy"
              quality={82}
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-white/95 dark:bg-[#111827]/95 hover:bg-[#F8FAFC] dark:hover:bg-[#1e293b] text-[#0F172A] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-[#334155] rounded-lg w-10 h-10 flex items-center justify-center shadow-[0_8px_22px_rgba(15,23,42,0.14)] transition-colors"
              aria-label={t("labels.closeModal")}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6">
            {/* Title */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                  {project.name}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-[#475569] dark:text-[#94a3b8] text-base leading-relaxed mb-6">
              {project.fullDescription}
            </p>

            {/* Technologies */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-3">
                {t("labels.technologies")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[#F8FAFC] dark:bg-[#0f172a] text-[#475569] dark:text-[#94a3b8] text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#E2E8F0] dark:border-[#334155]">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center text-white bg-[#0F766E] hover:bg-[#115E59] font-semibold rounded-lg py-3 transition-colors"
              >
                <svg
                  className="w-4 h-4 me-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                {t("labels.viewProject")}
              </a>
              <button
                onClick={onClose}
                className="px-6 py-3 text-[#0F172A] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-[#334155] rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#1e293b] font-semibold transition-colors"
              >
                {t("labels.close")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body,
  );
};

export default ProjectModal;
