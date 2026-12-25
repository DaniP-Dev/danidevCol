"use client";

import { Link } from "@/src/i18n/navigation";
import "./CardService.css";

export interface CardServiceProps {
  href: string;
  title: string;
  description: string;
  icon?: string;
}

const icons = ["💻", "📱", "☁️", "🔒", "🛠️", "🎨", "🚀"];

export default function CardService({ href, title, description, icon }: CardServiceProps) {
  const slugHash = Array.from(href).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const computedIcon = icons[slugHash % icons.length];
  const displayedIcon = icon ?? computedIcon;

  return (
    <Link href={href} className="block h-full">
      <div className="floating-card card-service-wrapper">
        <div className="content-container-service">
          <div className="content-top-service">
            <div className="service-icon" aria-hidden="true">{displayedIcon}</div>
            <p className="title-service">{title}</p>
          </div>
          <div className="content-bottom-service">
            <p className="description-service">{description}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
