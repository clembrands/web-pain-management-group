import { PageShell } from "@/components/page-shell";
import { LogoMarquee } from "@/components/design/sections";
import { PartnerDirectory } from "@/components/partner-list";
import { PartnerStates } from "@/components/partner-states";
import partnerLogos from "@/content/partner-logos.json";
import { getPartnerHospitals } from "@/sanity/lib/content";
import { routeMetadata } from "@/lib/seo";
import { directoryCounts } from "@/lib/partner-stats";

const path = "/our-partners/";
export const metadata = routeMetadata(path);

// Hospitals by name, city, and state, for hospital leaders. Patients get the same list by
// pain center on Find a Clinic.
export default async function OurPartnersPage() {
  const partners = await getPartnerHospitals();
  const counts = directoryCounts(partners);
  return (
    <PageShell
      path={path}
      eyebrow="Our Partners"
      lede={`PMG has ${counts.hospitals} partner hospitals in ${counts.states} states. Each partner pain management center is part of a community hospital or health system. Choose a state to see every partner hospital there. Looking for pain care? [Find a clinic](/find-a-clinic/).`}
      secondary={{ label: "See Partners by State", href: "#partner-map" }}
      related={["/partnership/", "/results/", "/partnership/questions/"]}
    >
      <LogoMarquee
        logos={partnerLogos}
        title={`Trusted by ${counts.hospitals} hospitals and health systems in ${counts.states} states`}
      />
      <div className="border-t border-line">
        <PartnerStates title="Partners by state" />
      </div>
      <section className="border-t border-line bg-mist">
        <div className="container-shell section-space">
          <h2>Every partner hospital</h2>
          <PartnerDirectory partners={partners} show="hospitals" />
        </div>
      </section>
    </PageShell>
  );
}
