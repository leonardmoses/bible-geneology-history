import { Marcellus, Source_Sans_3 } from "next/font/google";
import { InlineScript } from "@/components/InlineScript";
import { hiddenParts, restoreScript } from "@/components/genealogy/viewSettings";
import "./globals.css";

// next/font downloads the fonts at build time and serves them from this site.
const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

export const metadata = {
  title: "Genealogy - Adam to Jesus",
  description:
    "Every generation from Adam to Jesus on one continuous timeline, splitting at David into Joseph's royal line and Mary's line.",
};

export default function RootLayout({ children }) {
  return (
    // data-hide starts with the default view (see TOGGLES); restoreScript
    // swaps in saved settings before React loads, hence suppressHydrationWarning.
    <html
      lang="en"
      data-hide={hiddenParts({})}
      className={`${marcellus.variable} ${sourceSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <InlineScript html={restoreScript} />
        {children}
      </body>
    </html>
  );
}
