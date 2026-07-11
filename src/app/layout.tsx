import type { Metadata } from "next";
import { Poppins, Inter, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/portfolio/ThemeProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Ahmed | Front-End Web Developer",
  description:
    "Transforming Ideas into Beautiful, Responsive & Interactive Web Experiences. Portfolio of Muhammad Ahmed — Front-End Web Developer from Bahawalpur, Pakistan.",
  keywords: [
    "Muhammad Ahmed",
    "Front-End Developer",
    "Web Developer",
    "Portfolio",
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "Responsive Design",
  ],
  authors: [{ name: "Muhammad Ahmed" }],
  icons: { icon: "/profile.jpg" },
  openGraph: {
    title: "Muhammad Ahmed | Front-End Web Developer",
    description:
      "Transforming Ideas into Beautiful, Responsive & Interactive Web Experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} ${manrope.variable} ${spaceGrotesk.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter)" }}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}