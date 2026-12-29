import Link from "next/link";
import type { PartnerHospital } from "@/content/legacy/partners";
import { partnerStates } from "@/content/legacy/states";

export const stateBySlug = (slug: string) =>
  partnerStates.find((s) => s.slug === slug);

// Lists are already grouped by state, so a partner without a city shows no location line
// rather than repeating the state.
export const partnerLocation = (p: PartnerHospital) =>
  p.city ? `${p.city}, ${stateBySlug(p.state)?.abbr}` : undefined;

// The hospital behind a partner pain center. Records without one use the center's name.
export const hospitalName = (p: PartnerHospital) => p.hospital ?? p.name;

export const byHospitalName = (a: PartnerHospital, b: PartnerHospital) =>
  hospitalName(a).localeCompare(hospitalName(b));

// A hospital's name, linked to the hospital's own website where the record has one.
function HospitalName({ partner }: { partner: PartnerHospital }) {
  if (!partner.hospitalWebsite) return hospitalName(partner);
  return (
    <a
      href={partner.hospitalWebsite}
      className="underline decoration-brand/40 underline-offset-4 hover:text-brand"
    >
      {hospitalName(partner)}
    </a>
  );
}

const telHref = (phone: string) => `tel:${phone.replace(/[^\d]/g, "")}`;

// Every partner in columns, grouped by state. Our Partners lists hospitals for hospital
// leaders; Find a Clinic lists the pain centers, with their phone numbers and
// Google profiles, for patients.
export function PartnerDirectory({
  partners,
  show,
}: {
  partners: PartnerHospital[];
  show: "hospitals" | "centers";
}) {
  return (
    <div className="mt-10 columns-1 gap-10 sm:columns-2 lg:columns-3">
      {partnerStates.map((s) => {
        const inState = partners.filter((p) => p.state === s.slug);
        return (
          <div key={s.slug} className="mb-8 break-inside-avoid">
            <h3 className="text-lg">
              <Link
                href={`/our-partners/${s.slug}/`}
                className="hover:text-brand"
              >
                {s.name}
              </Link>
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {show === "hospitals"
                ? inState.sort(byHospitalName).map((p) => (
                    <li key={p.name}>
                      <span className="text-ink">
                        <HospitalName partner={p} />
                      </span>
                      {partnerLocation(p) && (
                        <span className="block text-xs text-muted">
                          {partnerLocation(p)}
                        </span>
                      )}
                    </li>
                  ))
                : inState.map((p) => (
                    <li key={p.name}>
                      <span className="text-ink">{p.name}</span>
                      {hospitalName(p) !== p.name && (
                        <span className="block text-xs text-muted">
                          {hospitalName(p)}
                        </span>
                      )}
                      {partnerLocation(p) && (
                        <span className="block text-xs text-muted">
                          {partnerLocation(p)}
                        </span>
                      )}
                      {(p.phone || p.googleProfile) && (
                        <span className="flex flex-wrap gap-x-4">
                          {p.phone && (
                            <a
                              href={telHref(p.phone)}
                              className="inline-flex min-h-6 items-center text-xs font-medium text-brand underline underline-offset-4"
                            >
                              {p.phone}
                              <span className="sr-only"> for {p.name}</span>
                            </a>
                          )}
                          {p.googleProfile && (
                            <a
                              href={p.googleProfile}
                              className="inline-flex min-h-6 items-center text-xs font-medium text-brand underline underline-offset-4"
                            >
                              Google profile
                              <span className="sr-only"> for {p.name}</span>
                            </a>
                          )}
                        </span>
                      )}
                    </li>
                  ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

// One partner hospital as a hairline row, with the name of its pain center.
export function PartnerCard({ partner }: { partner: PartnerHospital }) {
  const hospital = hospitalName(partner);
  return (
    <li className="border-t border-line py-6">
      <h3 className="text-lg font-medium text-navy">
        <HospitalName partner={partner} />
      </h3>
      {partner.name !== hospital && (
        <p className="mt-1 text-sm text-ink">{partner.name}</p>
      )}
      {partnerLocation(partner) && (
        <p className="mt-1 text-sm text-muted">{partnerLocation(partner)}</p>
      )}
      {(partner.phone || partner.website) && (
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {partner.phone && (
            <a
              href={telHref(partner.phone)}
              className="inline-flex min-h-6 items-center font-medium text-brand underline underline-offset-4"
            >
              {partner.phone}
            </a>
          )}
          {partner.website && (
            <a
              href={partner.website}
              className="inline-flex min-h-6 items-center font-medium text-brand underline underline-offset-4"
            >
              Hospital website
              <span className="sr-only"> for {hospital}</span>
            </a>
          )}
        </p>
      )}
    </li>
  );
}
