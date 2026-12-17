import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STS · Founder Circles",
  description:
    "A private circle of entrepreneurs growing exponentially, together. Next Founder Circle starts January 2027. By application only.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "STS · Founder Circles",
    description: "A private circle of entrepreneurs growing exponentially, together. By application only.",
    images: [{ url: "/sts/hero-group.jpg", alt: "STS founders together" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
