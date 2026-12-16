import { Geist, Spectral } from "next/font/google";

/**
 * The landing's two faces (brand book III·1): Spectral speaks, Geist is the
 * interface. Imported by the landing only, so the other routes don't load them.
 */
export const spectral = Spectral({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  display: "swap",
});

export const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});
