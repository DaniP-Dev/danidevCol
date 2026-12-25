"use client";

import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  return (
    <header className="app-header h-16 md:h-20 w-full bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-xl border-b border-[#E2E8F0] dark:border-[#1e293b] flex items-center justify-between px-4 md:px-6 sticky top-0 z-50">
      <Logo />
      <div className="flex items-center gap-2 md:gap-4">
        {/* Mode Toggle */}
        <ThemeToggle />
        {/* Language Switcher */}
        <LanguageToggle />
      </div>
    </header>
  );
}
