import { BreadcrumbStructuredData } from "@/components/pages/structured-data";

import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import ConnectSection
  from "@/components/connect/connect-section";

import ProfessionalInquiry
  from "@/components/contact/professional-inquiry";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Connect",

  description: "Connect with Drashti Mehta for professional opportunities, research collaboration, technical consulting and interdisciplinary innovation.",

  path: "/connect",
});


export default function ConnectPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-detail-page"
    >
      <BreadcrumbStructuredData
        items={[
          {
            label: "Universe",
            href: "/",
          },
          {
            label: "Connect",
            href: "/connect",
          },
        ]}
      />

      <Breadcrumbs
        items={[]}
        current="Connect"
      />

      <h1 className="dm-route-title">
        Connect with Drashti
      </h1>

      <ConnectSection />

      <ProfessionalInquiry />
    </main>
  );
}