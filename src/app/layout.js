import { Monomaniac_One, Open_Sans, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import "@/styles/theme.scss";
import LenisSmoothScroll from "@/lib/LenisScrool";
import { Navbar } from "@/components/Navbar/Navbar";
import NoSSRBootstrap from "@/lib/bootstrap";

// 1. Add the required 'weight' property
const monoManiac = Monomaniac_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-monomaniac",
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
})

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
})

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-opensans",
  display: "swap"
})

export const metadata = {
  title: 'BitNow Website',
  description: 'Description here',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Prevent zoom */}
        <link rel="icon" href="/logo/favicon.png" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
      </head>
      <body
        className={`${monoManiac.variable} ${poppins.variable} ${openSans.variable} ${roboto.variable}`}
        suppressHydrationWarning={true}
      >
        <NoSSRBootstrap />
        <LenisSmoothScroll>
          <Navbar />
          {children}
        </LenisSmoothScroll>
      </body>
    </html>
  );
}
