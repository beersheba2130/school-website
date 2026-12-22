import "@/lib/node-polyfill";
import NodeFix from "@/components/node-fix";
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import { latto, poppins } from "@/utils/font";
import TopHeader from "@/components/top-header";
import Marque from "@/components/marque";
import Footer from "@/components/footer";
import Link from "next/link";
import GoogleTM from "@/components/google-tm";
import StickyButtons from "@/components/sticky-buttons";
import { server_query_function } from "@/lib/graphql";
import PopupManager from "@/components/popup-manager";
import type { AdmissionPopupData } from "@/components/admission-popup";


export const dynamic = "force-dynamic";
export const revalidate = 0;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://beershebaschoolhaldwani.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CBSE School in Haldwani | Beersheba Senior Secondary School",
    template: "%s | Beersheba Senior Secondary School, Haldwani",
  },
  description:
    "Beersheba Senior Secondary School, Haldwani, established 1977: CBSE education, inclusive learning, Robotics/STEM and student life.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CBSE School in Haldwani | Beersheba Senior Secondary School",
    description:
      "Beersheba Senior Secondary School, Haldwani, established 1977: CBSE education, inclusive learning, Robotics/STEM and student life.",
    url: SITE_URL,
    siteName: "Beersheba Senior Secondary School, Haldwani",
    locale: "en_IN",
    type: "website",
  },
};

const SCHOOL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Beersheba Senior Secondary School, Haldwani",
  url: SITE_URL,
  foundingDate: "1977-07-04",
  email: "beershebaschool_hld@rediffmail.com",
  telephone: "+91-8679774511",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Civil Lines, Nainital Road",
    addressLocality: "Haldwani",
    addressRegion: "Uttarakhand",
    postalCode: "263139",
    addressCountry: "IN",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let latestEvent = null;
  let admissionPopup: AdmissionPopupData | null = null;

  try {
    const eventData = (await server_query_function(`
      query {
        newsEvents(orderBy: updatedAt_DESC, first: 1) {
          id
          newsHeading
          newsImage {
            url
          }
        }
      }
    `)) as any;
    latestEvent = eventData?.newsEvents?.[0] || null;
  } catch (error) {
    console.error("Failed to fetch popup event:", error);
  }

  // Fetch Admission Open popup from Hygraph (gracefully returns null until model is created)
  const endpoint = process.env.NEXT_PUBLIC_HYGRAPH_ENDPOINT;
  const token = process.env.HYGRAPH_TOKEN;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          query: `
            query {
              admissionPopups(orderBy: updatedAt_DESC, first: 1, where: { isActive: true }) {
                id
                title
                isActive
                buttonText
                buttonLink
                images {
                  url
                }
              }
            }
          `,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        admissionPopup = json?.data?.admissionPopups?.[0] || null;
      }
    } catch {
      // Silently ignore until Admission Popup model is created in Hygraph
    }
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${latto.className} bg-white overflow-x-hidden`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHOOL_JSON_LD) }}
        />
        <NodeFix />
        <TopHeader /> 
        <Header />
        <Marque />
        {children}
        <PopupManager admissionPopup={admissionPopup} event={latestEvent} />
        <StickyButtons />
        <Footer />
        <GoogleTM />

      </body>
    </html>
  );
}
