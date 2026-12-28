// Generated from inventory/partners.csv: the 40 partner hospitals behind the live
// /our-partners/ state filter. Names are as the live site shows them, except where PMG
// has corrected them (Cole McMath, Pastel, Dec 17, 2026): Perry County Memorial Hospital,
// Beacon Allegan Pain Management Center, and Maysville for Meadowview.
//
// `name` is the pain center or program; `hospital` is the hospital it belongs to, shown on
// Our Partners because PMG asked for hospital names with city and state (Cole McMath,
// Pastel, Dec 22, 2026). Hospital names, and the ten cities the live site lacks, were read
// on each hospital's own website or its state hospital association listing on Dec 28, 2026
// (inventory/partner-hospitals.csv lists the source of each). Phone numbers appear only
// where the live site has them.
//
// Sanity holds partner data once imported (scripts/import-partners.ts). Until then, and
// whenever the dataset has no partner records, the site reads this list.

export type PartnerHospital = {
  // The pain center or program, as PMG names it.
  name: string;
  // The hospital the center belongs to. Records without one fall back to `name`.
  hospital?: string;
  state: string;
  city?: string;
  phone?: string;
  website?: string;
  legacyUrl?: string;
};

export const partnerHospitals: PartnerHospital[] = [
  {
    name: "Ferrell Pain Management Center",
    hospital: "Ferrell Hospital",
    state: "illinois",
    city: "Eldorado",
    website: "https://www.ferrellhosp.org/",
    legacyUrl: "/em_portfolios/ferrell-pain-management-center/",
  },
  {
    name: "Marshall Browning",
    hospital: "Marshall Browning Hospital",
    state: "illinois",
    city: "Du Quoin",
    website:
      "https://www.marshallbrowninghospital.com/getpage.php?name=Pain_Management_Clinic&sub=Services",
    legacyUrl: "/em_portfolios/marshall-browning/",
  },
  {
    name: "MASSAC Hospital",
    hospital: "Massac Memorial Hospital",
    state: "illinois",
    city: "Metropolis",
    website: "https://www.massachealth.org/",
    legacyUrl: "/em_portfolios/massac-hospital/",
  },
  {
    name: "Decatur County Memorial Pain Management Center",
    hospital: "Decatur County Memorial Hospital",
    state: "indiana",
    city: "Greensburg",
    phone: "812-663-1185",
    website: "https://www.dcmh.net/health-services/clinical-services/pain/",
    legacyUrl: "/em_portfolios/decatur-county-memorial-pain-management-center/",
  },
  {
    name: "Hancock Pain Management",
    hospital: "Hancock Regional Hospital",
    state: "indiana",
    city: "Greenfield",
    phone: "317-468-4090",
    website:
      "https://www.hancockhealth.org/location/hancock-pain-management-center/",
    legacyUrl: "/em_portfolios/hancock-pain-management/",
  },
  {
    name: "Perry County Memorial Hospital",
    hospital: "Perry County Memorial Hospital",
    state: "indiana",
    city: "Tell City",
    website: "https://www.pchospital.org/",
    legacyUrl: "/em_portfolios/perry-county-memorial-hosplital/",
  },
  {
    name: "PUTNAM COUNTY HOSPITAL PAIN MANAGEMENT CENTER",
    hospital: "Putnam County Hospital",
    state: "indiana",
    city: "Greencastle",
    phone: "765-658-2706",
    website: "https://www.pchosp.org/pain-management-center",
    legacyUrl: "/em_portfolios/putnam-county-hospital-pain-management-center/",
  },
  {
    name: "Breckinridge Health Pain Management Center",
    hospital: "Breckinridge Memorial Hospital",
    state: "kentucky",
    city: "Hardinsburg",
    website: "https://www.mybreckhealth.org/",
    legacyUrl: "/em_portfolios/breckinridge-health-pain-management-center/",
  },
  {
    name: "Harrison Memorial Pain Management",
    hospital: "Harrison Memorial Hospital",
    state: "kentucky",
    city: "Cynthiana",
    phone: "859-235-3724",
    website: "https://harrisonmemhosp.com/services/pain-management/",
    legacyUrl: "/em_portfolios/harrison-memorial-pain-management/",
  },
  {
    name: "MEADOWVIEW INTERVENTIONAL PAIN MANAGEMENT",
    hospital: "Meadowview Regional Medical Center",
    state: "kentucky",
    city: "Maysville",
    phone: "606-759-2180",
    website: "https://www.meadowviewregional.com/pain-management-services",
    legacyUrl: "/em_portfolios/meadowview-interventional-pain-management/",
  },
  {
    name: "OHIO COUNTY PAIN CARE",
    hospital: "Ohio County Hospital",
    state: "kentucky",
    city: "Hartford",
    phone: "270-298-5445",
    website: "https://ochcares.com/Pain",
    legacyUrl: "/em_portfolios/ohio-county-pain-care/",
  },
  {
    name: "TWIN LAKES PAIN MANAGEMENT CENTER",
    hospital: "Owensboro Health Twin Lakes Medical Center",
    state: "kentucky",
    city: "Leitchfield",
    phone: "270-259-9405",
    website: "https://www.tlrmc.com/",
    legacyUrl: "/em_portfolios/twin-lakes-pain-management-center/",
  },
  {
    name: "Houlton Regional Hospital",
    hospital: "Houlton Regional Hospital",
    state: "maine",
    city: "Houlton",
    website: "https://houltonregional.org/",
    legacyUrl: "/em_portfolios/houlton-regional-hospital/",
  },
  {
    name: "Northern Maine Medical Center",
    hospital: "Northern Maine Medical Center",
    state: "maine",
    city: "Fort Kent",
    website: "https://nmmc.org/services/outpatient/pain-management/",
    legacyUrl: "/em_portfolios/northern-maine-medical-center/",
  },
  {
    name: "Beacon Allegan Pain Management Center",
    hospital: "Beacon Allegan",
    state: "michigan",
    city: "Allegan",
    phone: "269-686-4300",
    website:
      "https://locations.beaconhealthsystem.org/mi/allegan/beacon-allegan-pain-mangement-center",
    legacyUrl: "/em_portfolios/allegan-pain-management-center/",
  },
  {
    name: "MEMORIAL PAIN CLINIC",
    hospital: "Memorial Healthcare",
    state: "michigan",
    city: "Owosso",
    phone: "989-729-4190",
    website:
      "https://www.memorialhealthcare.org/location/memorial-healthcare-pain-management/",
    legacyUrl: "/em_portfolios/memorial-pain-clinic/",
  },
  {
    name: "SPINE AND PAIN PROGRAM AT MYMICHIGAN MEDICAL CENTER",
    hospital: "MyMichigan Medical Center West Branch",
    state: "michigan",
    city: "West Branch",
    phone: "989-343-3730",
    website:
      "https://www.mymichigan.org/conditions-treatments/pain-management/outpatient-pain-management-programs/spine-and-pain-program/",
    legacyUrl:
      "/em_portfolios/spine-and-pain-program-at-mymichigan-medical-center-west-branch/",
  },
  {
    name: "Columbus Regional",
    hospital: "Columbus Regional Healthcare System",
    state: "north-carolina",
    city: "Whiteville",
    website: "https://crhealthcare.org/services/pain-management/",
    legacyUrl: "/em_portfolios/columbus-regional/",
  },
  {
    name: "ACRMC Restorative Pain Care",
    hospital: "Adams County Regional Medical Center",
    state: "ohio",
    city: "Seaman",
    phone: "937-386-3099",
    website: "https://acrmc.com/restorative-pain-care/",
    legacyUrl: "/em_portfolios/acrmc-restorative-pain-care/",
  },
  {
    name: "Avita Pain Management",
    hospital: "Galion Hospital, Avita Health System",
    state: "ohio",
    city: "Galion",
    phone: "419-462-4547",
    website: "https://avitahealth.org/services/pain-management/",
    legacyUrl: "/em_portfolios/avita-pain-management-center-galion/",
  },
  {
    name: "Blanchard Valley Pain Management Centers",
    hospital: "Blanchard Valley Hospital",
    state: "ohio",
    city: "Findlay",
    phone: "419-423-5555",
    website:
      "https://www.bvhealthsystem.org/services/pain-management/pain-management",
    legacyUrl:
      "/em_portfolios/blanchard-valley-pain-management-center-findlay/",
  },
  {
    name: "Clinton Pain Management Center",
    hospital: "Clinton Memorial Hospital",
    state: "ohio",
    city: "Wilmington",
    phone: "937-283-2580",
    website: "https://www.cmhregional.com/pain-management",
    legacyUrl: "/em_portfolios/clinton-pain-management-center/",
  },
  {
    name: "Crystal Clinic Pain Management Center",
    hospital: "Crystal Clinic Orthopaedic Center",
    state: "ohio",
    city: "Akron",
    phone: "330-668-6789",
    website: "https://www.crystalclinic.com/services/pain-management",
    legacyUrl: "/em_portfolios/crystal-clinic-pain-management-center/",
  },
  {
    name: "Fisher-Titus Pain Management Centers",
    hospital: "Fisher-Titus Medical Center",
    state: "ohio",
    city: "Norwalk",
    phone: "419-660-6901",
    website: "https://www.fishertitus.org/medical-services/pain-management/",
    legacyUrl: "/em_portfolios/fisher-titus-pain-management-center-sandusky/",
  },
  {
    name: "Grand Lake PAIN MANAGEMENT CENTER",
    hospital:
      "Joint Township District Memorial Hospital, Grand Lake Health System",
    state: "ohio",
    city: "St. Marys",
    phone: "419-394-9520",
    website: "https://grandlakehealth.org/services/pain-management/",
    legacyUrl: "/em_portfolios/new-day-pain-management-center/",
  },
  {
    name: "Henry County Pain Management Center",
    hospital: "Henry County Hospital",
    state: "ohio",
    city: "Napoleon",
    phone: "419-591-3859",
    website:
      "https://www.henrycountyhospital.org/our-services/pain-management-center/",
    legacyUrl: "/em_portfolios/henry-county-pain-management-center/",
  },
  {
    name: "Knox Center for Pain Management",
    hospital: "Knox Community Hospital",
    state: "ohio",
    city: "Mt. Vernon",
    phone: "740-393-9866",
    website: "https://www.kch.org/center-pain-management",
    legacyUrl: "/em_portfolios/knox-center-for-pain-management/",
  },
  {
    name: "MADISON HEALTH PAIN MANAGEMENT",
    hospital: "Madison Health",
    state: "ohio",
    city: "London",
    phone: "740-845-7660",
    website: "http://www.madison-health.com/painmanagement.php",
    legacyUrl: "/em_portfolios/madison-health-pain-management/",
  },
  {
    name: "MAGRUDER PAIN MANAGEMENT CENTER",
    hospital: "Magruder Hospital",
    state: "ohio",
    city: "Port Clinton",
    phone: "419-732-3972",
    website: "https://www.magruderhospital.com/",
    legacyUrl: "/em_portfolios/magruder-pain-management-center/",
  },
  {
    name: "MEMORIAL PAIN SOLUTIONS",
    hospital: "Memorial Hospital",
    state: "ohio",
    city: "Marysville",
    phone: "937-578-4580",
    website: "https://memorialohio.com/services/pain-solutions/",
    legacyUrl: "/em_portfolios/memorial-pain-solutions/",
  },
  {
    name: "Parkview Pain Management Clinic",
    hospital: "Parkview Bryan Hospital",
    state: "ohio",
    city: "Bryan",
    phone: "419-633-7343",
    website:
      "https://www.parkview.com/locations/pain-management-clinic-at-parkview-bryan-hospital",
    legacyUrl:
      "/em_portfolios/community-hospitals-wellness-centers-pain-management-center/",
  },
  {
    name: "PAULDING COUNTY PAIN MANAGEMENT",
    hospital: "Paulding County Hospital",
    state: "ohio",
    city: "Paulding",
    phone: "419-399-1136",
    website: "https://pauldingcountyhospital.com/pain-management/",
    legacyUrl: "/em_portfolios/paulding-county-pain-management/",
  },
  {
    name: "Southeastern Pain Management",
    hospital: "OhioHealth Southeastern Medical Center",
    state: "ohio",
    city: "Cambridge",
    website:
      "https://www.ohiohealth.com/locations/hospitals/southeastern-medical-center",
    legacyUrl: "/em_portfolios/southeastern-pain-management/",
  },
  {
    name: "UH SAMARITAN PAIN CLINIC",
    hospital: "UH Samaritan Medical Center",
    state: "ohio",
    city: "Ashland",
    phone: "419-207-2721",
    website:
      "https://www.uhhospitals.org/locations/uh-samaritan-medical-center/services/pain-clinic",
    legacyUrl: "/em_portfolios/uh-samaritan-pain-clinic/",
  },
  {
    name: "VAN WERT COUNTY PAIN MANAGEMENT CENTER",
    hospital: "OhioHealth Van Wert Hospital",
    state: "ohio",
    city: "Van Wert",
    phone: "419-232-6060",
    website:
      "https://www.ohiohealth.com/locations/hospitals/van-wert-hospital/physician-practices",
    legacyUrl: "/em_portfolios/van-wert-county-pain-management-center/",
  },
  {
    name: "WAYNE HEALTH PAIN MANAGEMENT",
    hospital: "Wayne HealthCare",
    state: "ohio",
    city: "Greenville",
    phone: "937-569-7246",
    website: "https://www.waynehealthcare.org/our-services/pain-management/",
    legacyUrl: "/em_portfolios/wayne-health-pain-management/",
  },
  {
    name: "Edgewood Pain Management Center",
    hospital: "Edgewood Surgical Hospital",
    state: "pennsylvania",
    city: "Transfer",
    phone: "724-646-7246",
    website: "https://edgewoodsurgical.com/pain-management-2/",
    legacyUrl: "/em_portfolios/edgewood-pain-management-center/",
  },
  {
    name: "Hardin Medical Center",
    hospital: "Hardin Medical Center",
    state: "tennessee",
    city: "Savannah",
    website: "https://www.hardinmedicalcenter.org/services",
    legacyUrl: "/em_portfolios/hardin-medical-center/",
  },
  {
    name: "RHEA PAIN MANAGEMENT CENTER",
    hospital: "Rhea Medical Center",
    state: "tennessee",
    city: "Dayton",
    phone: "423-285-5220",
    website: "https://rheamedical.org/services/pain-management-center/",
    legacyUrl: "/em_portfolios/rhea-pain-management-center/",
  },
  {
    name: "Edgerton Hospital Pain & Spine Center",
    hospital: "Edgerton Hospital and Health Services",
    state: "wisconsin",
    city: "Edgerton",
    phone: "608-561-6641",
    website: "https://www.edgertonhospital.com/our-services/pain-spine-center/",
    legacyUrl: "/em_portfolios/edgerton-hospital-pain-spine-center/",
  },
];
