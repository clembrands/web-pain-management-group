import Image from "next/image";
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
      lede="Patient perspectives from PMG partner pain centers, including a selection of Google reviews shown in full."
      related={["/find-a-clinic/", "/pain-education/", "/our-partners/"]}
    >
      <section className="container-shell pt-16 pb-10 md:pt-24 md:pb-14" aria-labelledby="patient-perspectives">
        <div className="grid overflow-hidden border border-line bg-mist md:grid-cols-[1.05fr_1fr]">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px]">
            <Image
              src="/assets/partner-photos/fisher-titus.webp"
              alt="The entrance and sign of Fisher-Titus"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <span className="absolute bottom-0 left-0 bg-navy/90 px-4 py-2 text-xs font-medium text-white">
              Fisher-Titus, Ohio
            </span>
          </div>
          <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-14">
            <h2 id="patient-perspectives" className="max-w-md">Patient experiences at our partner pain centers</h2>
            <p className="mt-4 max-w-lg text-muted">
              Read what patients have shared about their experiences at PMG partner pain centers in their own words.
            </p>
            <a
              className="button button-primary mt-6"
              href="#written-reviews"
            >
              Read patient reviews
            </a>
          </div>
        </div>
      </section>
      <section className="container-shell pt-6 pb-16 md:pb-24" aria-labelledby="written-reviews">
        <h2 id="written-reviews" className="mx-auto mb-10 max-w-4xl">Reviews from patients</h2>
        <div className="mx-auto grid max-w-4xl gap-12">
          {patientReviews.map((r) => (
            <PatientReviewQuote key={r.partner} review={r} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
