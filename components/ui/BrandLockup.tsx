import Link from "next/link";
import { site } from "@/content/site";
import BrandMark from "./BrandMark";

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
        <BrandMark
          color={inverse ? "#F4EEE2" : "#742F27"}
          accentColor={inverse ? "#D7B980" : "#B28C57"}
          className="h-full w-full"
        />
      </span>
      {!compact && (
        <span className="brand-wordmark">
          <span>Vaidhikam</span>
          <span>Holyspot</span>
        </span>
      )}
    </Link>
  );
}
