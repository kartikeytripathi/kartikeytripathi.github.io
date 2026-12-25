import { IBM_Plex_Mono, Lato, Saira_Stencil_One, Source_Sans_3 } from "next/font/google";

export const stencil = Saira_Stencil_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-stencil",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
  variable: "--font-lato",
});

export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-source-sans",
});
