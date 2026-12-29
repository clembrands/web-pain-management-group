import {
  patientReviewLabel,
  type PatientReview,
} from "@/content/patient-reviews";
import { testimonials } from "@/content/testimonials";

// A quote set light and italic behind a hairline, with a small tracked byline.
function QuoteFigure({
  quote,
  byline,
  dark = false,
}: {
  quote: string;
  byline: string;
  dark?: boolean;
}) {
  return (
    <figure
      className={`border-l pl-6 md:pl-8 ${dark ? "border-sky/60" : "border-brand/50"}`}
    >
      <blockquote
        className={`display-sans text-xl leading-relaxed font-light italic md:text-2xl ${dark ? "text-white" : "text-navy"}`}
      >
        {"“"}
        {quote}
        {"”"}
      </blockquote>
      <figcaption
        className={`label mt-6 ${dark ? "text-[#c4d3df]" : "text-muted"}`}
      >
        {byline}
      </figcaption>
    </figure>
  );
}

// A named hospital-leader quote, verbatim from the live site.
export function TestimonialQuote({
  name,
  tone = "light",
}: {
  name: string;
  tone?: "light" | "dark";
}) {
  const t = testimonials.find((x) => x.name === name);
  if (!t) throw new Error(`No testimonial for ${name}`);
  const byline = [
    [t.name, t.credentials].filter(Boolean).join(", "),
    t.title,
    t.organization,
  ]
    .filter(Boolean)
    .join(" · ");
  return <QuoteFigure quote={t.quote} byline={byline} dark={tone === "dark"} />;
}

// A patient's Google review, credited to the pain center and never to the reviewer.
export function PatientReviewQuote({ review }: { review: PatientReview }) {
  return (
    <QuoteFigure
      quote={review.quote}
      byline={[patientReviewLabel, review.clinic, review.location].join(" · ")}
    />
  );
}
