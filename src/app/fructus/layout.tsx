import type { Metadata } from "next";

const title = "Fructus – Private finance & investments, done for you";
const description =
  "Spending, income and investments across every currency you use, in one beautiful app on a platform that is yours alone. Open source, private by design, set up and run for you.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/fructus" },
  openGraph: {
    title,
    description,
    url: "/fructus",
    siteName: "Fructus",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/fructus/fructus-og.jpg",
        width: 1280,
        height: 640,
        alt: "Fructus – beautiful, simple and private finance and investment tracking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/fructus/fructus-og.jpg"],
  },
};

export default function FructusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
