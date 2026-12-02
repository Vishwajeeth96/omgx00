import type { Metadata } from "next";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import "./globe.css";
import Nav from "@/components/Nav";
import HalftoneFooter from "@/components/HalftoneFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://omgx.ai"),
  title: {
    default: "OMGX AI — Think Beyond. Engineer What's Next.",
    template: "%s — OMGX AI",
  },
  description:
    "OMGX AI turns complex operational challenges into intelligent, engineered solutions: a 21-day Operations Audit, AI, industrial automation, immersive systems and hardware engineering.",
  icons: [{ rel: "icon", url: "/brand/omgx-logo.jpg" }],
  openGraph: {
    title: "OMGX AI — Think Beyond. Engineer What's Next.",
    description:
      "Your plant is losing money. We find where. In 21 days, we map the losses — then we engineer the fix.",
    images: ["/brand/omgx-logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <HalftoneFooter />
      </body>
    </html>
  );
}
