import Image from "next/image";
import { arrival } from "@/lib/content/landing";
import { URLS } from "@/lib/design-system";

/** Apple's official badge, unmodified. */
export default function AppStoreBadge({ compact = false }: { compact?: boolean }) {
  return (
    <a className="lp-badge" href={URLS.appStore}>
      <Image
        src="/landing/app-store-badge.svg"
        alt={arrival.badge}
        width={compact ? 120 : 156}
        height={compact ? 40 : 52}
      />
    </a>
  );
}
