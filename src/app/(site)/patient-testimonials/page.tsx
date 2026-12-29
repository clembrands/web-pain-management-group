import { PageShell } from "@/components/page-shell";
import { PatientReviewQuote } from "@/components/testimonial";
import { patientReviews } from "@/content/patient-reviews";
import { routeMetadata } from "@/lib/seo";

const path = "/patient-testimonials/";
export const metadata = routeMetadata(path);

// Google reviews of partner pain centers, laid out like the partner testimonials page.
export default function PatientTestimonialsPage() {
  return (
    <PageShell
      path={path}
      eyebrow="For Patients"
      lede="A selection of Google reviews of PMG partner pain centers, each shown in full, word for word."
      related={["/find-a-clinic/", "/pain-education/", "/our-partners/"]}
    >
      <section className="container-shell section-space">
        <div className="mx-auto grid max-w-4xl gap-12">
          {patientReviews.map((r) => (
            <PatientReviewQuote key={r.partner} review={r} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
