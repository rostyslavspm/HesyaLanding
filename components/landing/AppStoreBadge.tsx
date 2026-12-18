import Image from "next/image";
import { arrival } from "@/lib/content/landing";
import { URLS } from "@/lib/design-system";

/** Apple's official badges, unmodified. The Mac one is 203 wide at 52 high. */
export default function AppStoreBadge({
  compact = false,
  store = "ios",
}: {
  compact?: boolean;
  store?: "ios" | "mac";
}) {
  const mac = store === "mac";
  const height = compact ? 40 : 52;
  const width = mac ? (compact ? 156 : 203) : compact ? 120 : 156;
  return (
    <a className="lp-badge" href={mac ? URLS.macAppStore : URLS.appStore}>
      <Image
        src={mac ? "/landing/mac-app-store-badge.svg" : "/landing/app-store-badge.svg"}
        alt={mac ? arrival.macBadge : arrival.badge}
        width={width}
        height={height}
      />
    </a>
  );
}
