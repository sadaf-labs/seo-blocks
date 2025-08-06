import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SEO Content Generation Demo - AI-Powered Content Creation",
  description: "Experience our advanced SEO content generation system with fallback pipeline: DataForSEO → SerpAPI → GPT-4 → GPT-3.5. Generate market-specific content with schema.org structured data.",
  keywords: ["SEO", "content generation", "AI", "GPT-4", "DataForSEO", "SerpAPI", "schema.org", "structured data"],
  authors: [{ name: "SEO Content Demo" }],
  openGraph: {
    title: "SEO Content Generation Demo",
    description: "AI-powered content generation with fallback pipeline and schema injection",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Content Generation Demo",
    description: "AI-powered content generation with fallback pipeline and schema injection",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Schema.org Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "SEO Content Demo",
              "description": "Advanced SEO content generation system with AI fallback pipeline",
              "url": typeof window !== 'undefined' ? window.location.origin : '',
              "logo": {
                "@type": "ImageObject",
                "url": "/logo.png"
              },
              "sameAs": [
                "https://github.com/demo/seo-blocks"
              ]
            })
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "SEO Content Generation Demo",
              "description": "AI-powered content generation with fallback pipeline and schema injection",
              "url": typeof window !== 'undefined' ? window.location.origin : '',
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "/?keyword={search_term_string}&market={market}"
                },
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
