import { contact, sections } from "@/lib/routes";

export type NavItem = {
  href: string;
  label: string;
  children: { href: string; label: string }[];
};

// Every primary section, each with its in-menu children.
export const primaryNav: NavItem[] = sections.map((s) => ({
  href: s.path,
  label: s.navLabel ?? s.title,
  children: (s.children ?? [])
    .filter((c) => c.inMenu)
    .map((c) => ({ href: c.path, label: c.navLabel ?? c.title })),
}));

const findAClinic = { href: "/find-a-clinic/", label: "Find a Clinic" };
const painEducation = { href: "/pain-education/", label: "Pain Education" };

// Everything for patients under one name (Cole McMath, Pastel, Dec 22, 2026). Patient
// testimonials join here once PMG supplies them.
export const patientNav: NavItem = {
  href: findAClinic.href,
  label: "For Patients",
  children: [findAClinic, painEducation],
};
const isPatientSection = (item: NavItem) =>
  patientNav.children.some((c) => c.href === item.href);

// The sections with Find a Clinic and Pain Education folded into For Patients.
export const groupedNav: NavItem[] = primaryNav
  .filter((item) => item.href !== painEducation.href)
  .map((item) => (isPatientSection(item) ? patientNav : item));

// The header shows six items so the row fits a laptop: News folds into the About dropdown
// (its page and URL are unchanged; the footer still lists it as a section).
export const headerNav: NavItem[] = groupedNav
  .filter((item) => item.href !== "/news/")
  .map((item) =>
    item.href === "/about-us/"
      ? {
          ...item,
          children: [...item.children, { href: "/news/", label: "News" }],
        }
      : item,
  );

// Patients arrive looking for care, so Find a Clinic and Contact close the mobile menu.
export const utilityNav = [
  findAClinic,
  { href: contact.path, label: "Contact" },
];
