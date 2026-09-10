import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Aviso legal / Legal notice · Aura",
};

export default function AvisoLegalPage() {
  return <LegalPage doc="legal" />;
}
