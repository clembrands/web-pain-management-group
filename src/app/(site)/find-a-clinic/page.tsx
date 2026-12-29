import { PageFaqs } from "@/components/page-faqs";
import { PageShell } from "@/components/page-shell";
import { PartnerDirectory } from "@/components/partner-list";
import { PartnerStates } from "@/components/partner-states";
import { patientFaqs } from "@/content/pages/patient-faqs";
import { getPartnerHospitals } from "@/sanity/lib/content";
import { routeMetadata } from "@/lib/seo";
import { directoryCounts } from "@/lib/partner-stats";

const path = "/find-a-clinic/";
export const metadata = routeMetadata(path);

// Every partner pain center for patients, under For Patients in the header (Cole McMath,
// Pastel, Dec 22, 2026).
export default async function FindAClinicPage() {
  const partners = await getPartnerHospitals();
  const counts = directoryCounts(partners);
  return (
    <PageShell
      path={path}
      eyebrow="For Patients"
      lede={`PMG partner pain centers are part of community hospitals in ${counts.states} states. Choose your state, or browse every center below. Appointments are made directly with the hospital's pain center.`}
      primary={{ label: "Choose Your State", href: "#partner-map" }}
      secondary={{ label: "Pain Education", href: "/pain-education/" }}
      related={["/pain-education/", "/patient-testimonials/", "/contact/"]}
      closing={false}
    >
      <PartnerStates title="Pain centers by state" />
      <section className="border-t border-line bg-mist">
        <div className="container-shell section-space">
          <h2>Every partner pain center</h2>
          <PartnerDirectory partners={partners} show="centers" />
        </div>
      </section>
      <PageFaqs
        eyebrow="For patients and families"
        title="Visiting a partner center"
        questions={patientFaqs}
      />
    </PageShell>
  );
}
