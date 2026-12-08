import { notoSans } from "./fonts";

import {getLanguage} from "@/lib/i18n/server";
import LanguageProvider, {T} from "@/components/layout/LanguageProvider";
import HighlightProvider from "@/components/layout/HighlightProvider";
import {getHighlights} from "@/lib/highlights";
import {getSettings} from "@/lib/settings";
import PublicChrome from "@/components/layout/PublicChrome";
import JsonLd from "@/components/ui/JsonLd";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "./interaction-focus.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import BackToTop from "@/components/ui/BackToTop";

const metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {types:{"application/rss+xml":"/rss.xml"}},
  twitter: {card:"summary_large_image"},
  openGraph: { siteName: "UKM-F RISET FISIB UTM", locale: "id_ID", type: "website" },
  title: "UKM-F RISET FISIB UTM - #SemangatBerkarya",
  description: "Platform Kreatif untuk Minat Penelitian dan Penalaran di FISIB Universitas Trunojoyo Madura.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings,language]=await Promise.all([getSettings(),getLanguage()]);
  const generatedAt=Date.now();
  const highlights=await getHighlights(settings.highlight,generatedAt);
  return (
    <html lang={language} className={notoSans.variable} suppressHydrationWarning>
      <body 
        suppressHydrationWarning={true}
      >
        <LanguageProvider initialLanguage={language}>
        <HighlightProvider settings={settings.highlight} items={highlights} generatedAt={generatedAt}>
        {/* Navigasi Utama Atas */}
        <PublicChrome analytics><a href="#page-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-white focus:p-3"><T text={"Lewati navigasi"} /></a><Navbar settings={settings} /><JsonLd data={{"@context":"https://schema.org","@type":"WebSite",name:settings.organization,url:siteUrl}} /><JsonLd data={{"@context":"https://schema.org","@type":"Organization",name:settings.organization,url:siteUrl,logo:siteUrl+"/Logo-UKMFRiset.png"}} /></PublicChrome>
        
        {/* Konten Halaman Utama */}
        <div id="page-content" tabIndex={-1}>{children}</div>
        
        {/* Footer 4 Kolom Hitam Premium */}
        <PublicChrome><Footer settings={settings} /><BackToTop /></PublicChrome>

        {/* Tombol Back to Top Global */}
        </HighlightProvider>
        </LanguageProvider>

      </body>
    </html>
  );
}
export async function generateMetadata(){return (await getLanguage()) === "en" ? {...metadata,description:"A creative platform for research and critical thinking at FISIB, Universitas Trunojoyo Madura.",openGraph:{...metadata.openGraph,locale:"en_US"}} : metadata;}
