import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://gangadhar-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gangadhara Reddy Nallakaluva — AI/ML Engineer",
    template: "%s | Gangadhara Reddy",
  },
  description:
    "Final-year B.Tech (AI & ML) at Malla Reddy University and AIML Intern at SRIA Infotech. I build intelligent systems with LLMs, deep learning, and modern web stacks.",
  keywords: [
    "Gangadhara Reddy",
    "Gangadhar Reddy Nallakaluva",
    "AI Engineer",
    "Machine Learning Engineer",
    "LLM",
    "Deep Learning",
    "NLP",
    "Hyderabad",
    "Portfolio",
  ],
  authors: [{ name: "Gangadhara Reddy Nallakaluva" }],
  creator: "Gangadhara Reddy Nallakaluva",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Gangadhara Reddy Nallakaluva — AI/ML Engineer",
    description:
      "AI/ML Engineer building intelligent systems with LLMs, deep learning, and modern web stacks.",
    siteName: "Gangadhara Reddy Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gangadhara Reddy Nallakaluva — AI/ML Engineer",
    description:
      "AI/ML Engineer building intelligent systems with LLMs, deep learning, and modern web stacks.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var strip=function(el){if(el&&el.removeAttribute)el.removeAttribute('fdprocessedid');if(el&&el.querySelectorAll)el.querySelectorAll('[fdprocessedid]').forEach(function(c){c.removeAttribute('fdprocessedid')})};var o=new MutationObserver(function(m){for(var i=0;i<m.length;i++){var x=m[i];if(x.type==='attributes'&&x.attributeName==='fdprocessedid'&&x.target&&x.target.removeAttribute){x.target.removeAttribute('fdprocessedid')}if(x.addedNodes){for(var j=0;j<x.addedNodes.length;j++){var n=x.addedNodes[j];if(n.nodeType===1)strip(n)}}}});o.observe(document.documentElement,{attributes:true,attributeFilter:['fdprocessedid'],childList:true,subtree:true})}catch(e){}})();`,
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <CustomCursor />
            <Navbar />
            <main className="relative">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
