import Link from "next/link";
import { site } from "@/content/site";
import Image from "next/image";

export default function BrandLockup({
  compact = false,
  inverse = false,
}: {
  compact?: boolean;
  inverse?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={`brand-lockup group ${inverse ? "text-ivory" : "text-maroon"}`}
      data-brand-lockup
    >
      <span className="brand-seal" aria-hidden="true">
        <Image
          src="/images/marks/vaidhikam-emblem.webp"
          alt=""
          width={96}
          height={96}
          className="h-full w-full rounded-full object-cover"
        />
      </span>
      {!compact && (
        <span className="brand-wordmark">
          <span>Vaidhikam</span>
        </span>
      )}
    </Link>
  );
}
