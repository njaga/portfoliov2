"use client";


import { CommandMenu } from "@/components/command-menu";
import { DesktopNav } from "@/components/desktop-nav";
import Link from "@/components/localized-link";
import { MobileNav } from "@/components/mobile-nav";
import { ToggleTheme } from "@/components/toggle-theme";
import { MAIN_NAV } from "@/config/site";
import { useTranslation } from "@/hooks/use-translation";
import { defaultLocale, getTranslations } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/nav";

import { BrandContextMenu } from "./brand-context-menu";
import { LanguageSwitcher } from "./language-switcher";
import { SiteHeaderMark } from "./site-header-mark";
import { SiteHeaderWrapper } from "./site-header-wrapper";

export const SiteHeader = () => {
  const { t, mounted } = useTranslation();
  const translations = mounted ? t : getTranslations(defaultLocale);

  // Créer les items de navigation traduits
  const translatedNav: NavItem[] = MAIN_NAV.map((item) => {
    const translationKey =
      item.title.toLowerCase() as keyof typeof translations.nav;
    return {
      ...item,
      title: translations.nav[translationKey] || item.title,
    };
  });

  return (
    <>
      <div className="flex h-17" />
      <SiteHeaderWrapper
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-edge bg-background/95 px-2 backdrop-blur",
          "data-[affix=true]:shadow-[0_0_16px_0_black]/8 dark:data-[affix=true]:shadow-[0_0_16px_0_black]/80",
          "not-dark:data-[affix=true]:**:data-header-container:after:bg-border",
          "transition-shadow duration-300"
        )}
      >
        <div
          className="portfolio-shell mx-auto flex h-16 items-center justify-between gap-2 px-2 sm:gap-4"
          data-header-container
        >
          <BrandContextMenu>
            <Link href="/" aria-label={`Ndiaga Ndiaye — ${translations.nav.home}`} className="flex items-center gap-2 rounded-md font-semibold tracking-tight [&_svg]:h-8">
              <SiteHeaderMark />
              <span className="hidden whitespace-nowrap md:inline">Ndiaga Ndiaye</span>
            </Link>
          </BrandContextMenu>

          <div className="flex-1" />

          <DesktopNav items={translatedNav} />

          <div className="flex items-center gap-2">
            <CommandMenu />
            <LanguageSwitcher />
            <ToggleTheme />
            <MobileNav className="sm:hidden" items={translatedNav} />
          </div>
        </div>
      </SiteHeaderWrapper>
    </>
  );
};
