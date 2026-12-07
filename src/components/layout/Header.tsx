import Link from "next/link";
import { AnimatedLogo } from "./AnimatedLogo";
import { NavDesktop } from "./NavDesktop";
import { NavMobile } from "./NavMobile";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/Button";
import { business } from "@/content/business";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={`${business.name} — home`} className="shrink-0">
          <AnimatedLogo />
        </Link>
        <NavDesktop />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden md:block">
            <Button href="/book">Book Repair</Button>
          </div>
          <NavMobile />
        </div>
      </div>
    </header>
  );
}
