import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shoulder to Shoulder · Ecom Founder Circle",
  description:
    "A private circle of ecom founders growing exponentially, together. Next Ecom Founder Circle starts January 2027. By application only.",
  alternates: { canonical: "https://www.lennartvanderziel.com/ecom" },
  openGraph: {
    title: "Shoulder to Shoulder · Ecom Founder Circle",
    description: "A private circle of ecom founders growing exponentially, together. By application only.",
    images: [{ url: "/founders.jpg", width: 1200, height: 630, alt: "Shoulder to Shoulder" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
