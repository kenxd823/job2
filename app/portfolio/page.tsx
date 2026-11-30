import type { Metadata } from "next";
import {
  IBM_Plex_Sans_Thai,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { PortfolioClient } from "./PortfolioClient";

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-thai",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    absolute: "Phuwaret Phattarapakorn | Software Developer Portfolio",
  },
  description:
    "พอร์ตโฟลิโอของ Phuwaret Phattarapakorn — Software Developer บัณฑิตจบใหม่ด้านการพัฒนาซอฟต์แวร์ เชี่ยวชาญ Java, C, React Native, Expo และ Firebase",
};

export default function PortfolioPage() {
  const fontClasses = `${ibmPlexSansThai.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`;
  return <PortfolioClient fontClassName={fontClasses} />;
}
