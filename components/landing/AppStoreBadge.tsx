import Image from "next/image";
import { arrival } from "@/lib/content/landing";
import { URLS } from "@/lib/design-system";

/** Apple's official badge, unmodified. */
export default function AppStoreBadge() {
  return (
    <a className="lp-badge" href={URLS.appStore}>
      <Image
        src="/landing/app-store-badge.svg"
        alt={arrival.badge}
        width={156}
        height={52}
      />
    </a>
  );
}
