import type { Metadata } from "next";
import PrivacyPolicy from "@/components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "KYUSHU GO Privacy Policy | Journeymate",
  description: "Privacy Policy for the KYUSHU GO travel app by Journeymate Inc.",
};

export default function Page() {
  return (
    <PrivacyPolicy
      app={{ name: "KYUSHU GO", regionEn: "Fukuoka and the Kyushu region of Japan", regionJa: "福岡・九州" }}
    />
  );
}
