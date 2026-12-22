import Image from "next/image";
import Link from "next/link";

export default function BrandLogo({ href = "/", compact = false }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center" aria-label="Atari Bal — accueil">
      <Image
        src={compact ? "/logo-round.svg" : "/logo-horizontal.svg"}
        alt="Atari Bal — vêtements d'occasion, 100% originale"
        width={compact ? 58 : 164}
        height={compact ? 58 : 72}
        priority
        className={compact ? "h-12 w-12 object-contain" : "h-[58px] w-[134px] object-contain sm:h-[66px] sm:w-[152px]"}
      />
    </Link>
  );
}
