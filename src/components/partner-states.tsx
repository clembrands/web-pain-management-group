import Link from "next/link";
import { PartnerMap } from "@/components/partner-map";
import { partnerStates } from "@/content/legacy/states";

// The partner map beside the ten states as a text list. Shared by Our Partners and Find a
// Clinic; both send the reader on to the state pages.
export function PartnerStates({ title }: { title: string }) {
  return (
    <section
      id="partner-map"
      className="container-shell section-space grid scroll-mt-4 items-center gap-10 lg:grid-cols-[1.4fr_1fr]"
    >
      <div>
        <PartnerMap />
      </div>
      <nav aria-label="Partner states">
        <h2 className="text-2xl">{title}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-8 border-t border-line">
          {partnerStates.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/our-partners/${s.slug}/`}
                className="block border-b border-line py-3 text-sm font-medium text-navy hover:text-brand"
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
