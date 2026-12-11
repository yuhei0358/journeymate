import type { Metadata } from "next";
import PrivacyPolicy from "@/components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "KANSAI GO Privacy Policy | Journeymate",
  description: "Privacy Policy for the KANSAI GO travel app by Journeymate Inc.",
};

export default function Page() {
  return (
    <PrivacyPolicy
      app={{
        name: "KANSAI GO",
        regionEn: "Osaka, Kyoto, Nara, Kobe and the Kansai region of Japan",
        regionJa: "大阪・京都・奈良・神戸などの関西",
      }}
    />
  );
}
