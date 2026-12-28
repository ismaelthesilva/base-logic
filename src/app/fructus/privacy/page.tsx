import type { Metadata } from "next";
import Link from "next/link";

const title = "Fructus Privacy Policy";
const CONTACT_EMAIL = "me@ismaelsilva.com";

export const metadata: Metadata = {
  title,
  description: "How the Fructus app handles your data.",
  alternates: { canonical: "/fructus/privacy" },
};

const sections = [
  {
    heading: "Your data stays on your device",
    body: "Fructus stores your financial data on your device. The developer does not collect, receive, sell or share it. The app has no ads, analytics or tracking.",
  },
  {
    heading: "Network requests",
    body: "To show prices and exchange rates, the app sends asset symbols and currency codes to market data providers. To show company financial statements, it requests public filings from the U.S. SEC and Brazil's CVM. If you configure an AI provider, what you send to the assistant, including the financial data it needs to answer, goes to that provider under its own policy. These services receive your IP address as part of the connection.",
  },
  {
    heading: "Camera",
    body: "The camera is used only to scan QR codes for device pairing.",
  },
  {
    heading: "Deleting your data",
    body: "You can remove your data in the app, or delete the app.",
  },
];

export default function FructusPrivacy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm opacity-70">Last updated: 28 December 2026</p>
      {sections.map(({ heading, body }) => (
        <section key={heading} className="mt-10">
          <h2 className="text-xl font-semibold">{heading}</h2>
          <p className="mt-3 leading-relaxed">{body}</p>
        </section>
      ))}
      <section className="mt-10">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="mt-3">
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
      <p className="mt-10">
        <Link className="underline" href="/fructus">
          Back to Fructus
        </Link>
      </p>
    </main>
  );
}
