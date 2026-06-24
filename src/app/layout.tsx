import MainLayout from "./layouts/main-layout";
import "@/assets/css/main.scss";
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};
export const metadata = {
  metadataBase: new URL("https://zeus.vercel.app"),

  title: {
    default: "Zeus Spin & Win",
    template: "%s | Zeus",
  },

  description:
    "Spin the wheel and win exciting bonuses in Zeus Spin & Win. Try your luck and claim your reward instantly.",

  keywords: [
    "Zeus",
    "Spin and Win",
    "Casino Wheel",
    "Bonus Game",
    "Gates of Olympus",
    "Free Spins",
  ],

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    url: "https://zeus.vercel.app/",
    siteName: "Zeus Spin & Win",
    title: "Zeus Spin & Win",
    description:
      "Spin the wheel, unlock rewards, and claim your bonus in Zeus Spin & Win.",
    images: [
      {
        url: "/preview.webp",
        width: 1200,
        height: 630,
        alt: "Zeus Spin & Win Preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Zeus Spin & Win",
    description: "Spin the wheel and win exciting bonuses instantly.",
    images: ["/preview.webp"],
  },

  alternates: {
    canonical: "/",
  },

  other: {
    "color-scheme": "light only",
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
        <MainLayout>{children}</MainLayout>
        <div id="popups"></div>
      </body>
    </html>
  );
}
