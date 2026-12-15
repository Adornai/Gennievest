import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { companyInfo } from "@/data/gennievestData";
import { ThemeProvider } from "@/components/ThemeProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL("https://Gennievest.com"),
  title: {
    default: "Gennievest Properties | Beyond Properties, We Build Legacies.",
    template: "%s | Gennievest Properties",
  },
  description:
    "Gennievest Properties Company Limited connects individuals, families, and investors with verified land, residential homes, and strategic real estate investments in Enugu and Asaba, Nigeria.",
  applicationName: "Gennievest Properties",
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png" },
    ],
    shortcut: ["/images/logo.png"],
    apple: [
      { url: "/images/logo.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Gennievest Properties Company Limited",
    description:
      "Beyond Properties, We Build Legacies. Verified real estate opportunities and transparent property advisory in Nigeria.",
    url: "https://Gennievest.com",
    siteName: "Gennievest Properties",
    images: [
      {
        url: "/images/hero-house.jpg",
        width: 1200,
        height: 630,
        alt: "Gennievest Properties Company Limited",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gennievest Properties Company Limited",
    description:
      "Beyond Properties, We Build Legacies. Verified real estate opportunities in Enugu and Asaba, Nigeria.",
    images: ["/images/hero-house.jpg"],
  },
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: companyInfo.name,
    url: "https://Gennievest.com",
    slogan: companyInfo.slogan,
    telephone: companyInfo.phone,
    email: companyInfo.email,
  };

  // Prevents light-mode flash before React hydrates
  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem('Gennievest-theme');
        var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (saved === 'dark' || (!saved && systemDark)) {
          document.documentElement.classList.add('dark');
        }
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh bg-ivory font-sans text-ink selection:bg-champagne selection:text-emerald-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}