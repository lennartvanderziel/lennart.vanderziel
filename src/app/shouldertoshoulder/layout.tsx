import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shoulder to Shoulder · By Invitation",
  description:
    "A private circle of founders who grow together and have the time of their lives. By application only.",
  alternates: { canonical: "https://www.lennartvanderziel.com/shouldertoshoulder" },
  openGraph: {
    title: "Shoulder to Shoulder · By Invitation",
    description: "A private circle of founders growing exponentially, together. By application only.",
    images: [{ url: "/founders.jpg", width: 1200, height: 630, alt: "Shoulder to Shoulder" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
