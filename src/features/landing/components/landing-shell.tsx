import { Anton, Pixelify_Sans, Stack_Sans_Headline } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";

// Rubik and JetBrains Mono come from the root layout; these are the landing page's own faces.
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const stackSans = Stack_Sans_Headline({ variable: "--font-stack-sans", subsets: ["latin"], adjustFontFallback: false });
const pixelify = Pixelify_Sans({ variable: "--font-pixelify", subsets: ["latin"] });
const inter = localFont({ src: "../fonts/inter-variable.woff2", variable: "--font-inter", weight: "100 900" });

// The landing page is always light and sets its own type, so it ignores the app theme and the body's defaults.
// Outside the sections that opt in to border-box sizing it keeps the browser's content-box, as the design was built.
export default function LandingShell({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${anton.variable} ${stackSans.variable} ${pixelify.variable} ${inter.variable} w-full bg-white [color:#000] [line-height:normal] [:where(&)_*]:[box-sizing:content-box] [:where(&)_*::before]:[box-sizing:content-box] [:where(&)_*::after]:[box-sizing:content-box]`}
    >
      {children}
    </div>
  );
}
