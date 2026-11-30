import type { Metadata, Viewport } from "next";
import { Fraunces, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { identitas } from "@/lib/konten";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const judul = `${identitas.nama}, ${identitas.peran}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://yoseakristiawan.vercel.app"),
  title: { default: judul, template: `%s ${identitas.nama}` },
  description: identitas.ringkas,
  keywords: ["Yosea Kristiawan", "Web Developer", "PPLG", "Next.js", "Portofolio"],
  authors: [{ name: identitas.nama }],
  openGraph: {
    title: judul,
    description: identitas.ringkas,
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: identitas.nama,
  },
  twitter: { card: "summary", title: judul, description: identitas.ringkas },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf7ee" },
    { media: "(prefers-color-scheme: dark)", color: "#101a2c" },
  ],
};

const antiKedip = `(() => {
  try {
    var s = localStorage.getItem("tema");
    if (s !== "gelap" && s !== "terang") {
      s = matchMedia("(prefers-color-scheme: dark)").matches ? "gelap" : "terang";
    }
    document.documentElement.classList.toggle("dark", s === "gelap");
  } catch (e) {}
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${publicSans.variable} ${plexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: antiKedip }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
