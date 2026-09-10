import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacidad / Privacy · Aura",
};

export default function PrivacidadPage() {
  return <LegalPage doc="privacy" />;
}
