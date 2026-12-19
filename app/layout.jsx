import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { KB, profile } from "./data";
import "./globals.css";
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--disp",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--body",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--mono",
});
export const metadata = {
  title: profile.title,
  description: profile.description,
  icons: { icon: "/icon.png" },
  openGraph: {
    title: profile.title,
    description: profile.description,
    type: "website",
  },
};
export default function Layout({ children }) {
  return (
    <html
      lang="en"
      className={[display.variable, body.variable, mono.variable].join(" ")}
    >
      <body>
        {children}
        <noscript>
          <p>
            {profile.name} · {KB.email} · {KB.phone}
          </p>
        </noscript>
      </body>
    </html>
  );
}
