"use client";

import React from "react";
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

  if (!isOpen || !project) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-[#0F172A]/20 z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white border border-[#E2E8F0] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_24px_64px_rgba(15,23,42,0.18)]">
          {/* Header */}
          <div className="relative">
            <Image
              src={project.image}
              alt={`Trabajo de danidevcol: ${project.name}`}
              className="w-full h-64 object-cover rounded-t-lg"
              width={1200}
              height={640}
              sizes="(max-width: 768px) calc(100vw - 2rem), (max-width: 1024px) 80vw, 768px"
              loading="lazy"
              quality={82}
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0] rounded-lg w-10 h-10 flex items-center justify-center transition-colors"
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
          <div className="p-6">
            {/* Title */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-[#0F172A] mb-2">
                  {project.name}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-[#475569] text-base leading-relaxed mb-6">
              {project.fullDescription}
            </p>

            {/* Technologies */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-[#0F172A] mb-3">
                {t("labels.technologies")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[#F8FAFC] text-[#475569] text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#E2E8F0]">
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
                className="px-6 py-3 text-[#0F172A] border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] font-semibold transition-colors"
              >
                {t("labels.close")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectModal;
