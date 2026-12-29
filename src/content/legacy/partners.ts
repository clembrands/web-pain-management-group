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
// Hospital websites and Google profiles were added after PMG's December 29, 2026 call. The
// 11 profiles are the ones on Cole McMath's list of that day; no other center gets one.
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
  // The pain program's page on the hospital's website, where it has one.
  website?: string;
  // The hospital's own website, linked from its name on Our Partners.
  hospitalWebsite?: string;
  // The pain program's Google Business Profile, linked on Find a Clinic. Only the profiles
  // PMG approved have one.
  googleProfile?: string;
  legacyUrl?: string;
};

export const partnerHospitals: PartnerHospital[] = [
  {
    name: "Ferrell Pain Management Center",
    hospital: "Ferrell Hospital",
    state: "illinois",
    city: "Eldorado",
    website: "https://www.ferrellhospital.org/",
    hospitalWebsite: "https://www.ferrellhospital.org/",
    legacyUrl: "/em_portfolios/ferrell-pain-management-center/",
  },
  {
    name: "Marshall Browning",
    hospital: "Marshall Browning Hospital",
    state: "illinois",
    city: "Du Quoin",
    website:
      "https://www.marshallbrowninghospital.com/getpage.php?name=Pain_Management_Clinic&sub=Services",
    hospitalWebsite: "https://www.marshallbrowninghospital.com/",
    legacyUrl: "/em_portfolios/marshall-browning/",
  },
  {
    name: "MASSAC Hospital",
    hospital: "Massac Memorial Hospital",
    state: "illinois",
    city: "Metropolis",
    website: "https://www.massachealth.org/",
    hospitalWebsite: "https://www.massachealth.org/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Massac%20Memorial%20Pain%20Center&query_place_id=ChIJJ0IjeS0DeogR2s-0-XozDtA",
    legacyUrl: "/em_portfolios/massac-hospital/",
  },
  {
    name: "Decatur County Memorial Pain Management Center",
    hospital: "Decatur County Memorial Hospital",
    state: "indiana",
    city: "Greensburg",
    phone: "812-663-1185",
    website: "https://www.dcmh.net/health-services/clinical-services/pain/",
    hospitalWebsite: "https://www.dcmh.net/",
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
    hospitalWebsite: "https://www.hancockhealth.org/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Hancock%20Pain%20Management%20Center&query_place_id=ChIJfzf0IZwva4gRg2DpJXJ_zJg",
    legacyUrl: "/em_portfolios/hancock-pain-management/",
  },
  {
    name: "Perry County Memorial Hospital",
    hospital: "Perry County Memorial Hospital",
    state: "indiana",
    city: "Tell City",
    website: "https://www.pchospital.org/",
    hospitalWebsite: "https://www.pchospital.org/",
    legacyUrl: "/em_portfolios/perry-county-memorial-hosplital/",
  },
  {
    name: "PUTNAM COUNTY HOSPITAL PAIN MANAGEMENT CENTER",
    hospital: "Putnam County Hospital",
    state: "indiana",
    city: "Greencastle",
    phone: "765-658-2706",
    website: "https://www.pchosp.org/pain-management-center",
    hospitalWebsite: "https://www.pchosp.org/",
    legacyUrl: "/em_portfolios/putnam-county-hospital-pain-management-center/",
  },
  {
    name: "Breckinridge Health Pain Management Center",
    hospital: "Breckinridge Memorial Hospital",
    state: "kentucky",
    city: "Hardinsburg",
    website: "https://www.mybreckhealth.org/",
    hospitalWebsite: "https://www.mybreckhealth.org/",
    legacyUrl: "/em_portfolios/breckinridge-health-pain-management-center/",
  },
  {
    name: "Harrison Memorial Pain Management",
    hospital: "Harrison Memorial Hospital",
    state: "kentucky",
    city: "Cynthiana",
    phone: "859-235-3724",
    website: "https://harrisonmemhosp.com/services/pain-management/",
    hospitalWebsite: "https://harrisonmemhosp.com/",
    legacyUrl: "/em_portfolios/harrison-memorial-pain-management/",
  },
  {
    name: "MEADOWVIEW INTERVENTIONAL PAIN MANAGEMENT",
    hospital: "Meadowview Regional Medical Center",
    state: "kentucky",
    city: "Maysville",
    phone: "606-759-2180",
    website: "https://www.meadowviewregional.com/pain-management-services",
    hospitalWebsite: "https://www.meadowviewregional.com/",
    legacyUrl: "/em_portfolios/meadowview-interventional-pain-management/",
  },
  {
    name: "OHIO COUNTY PAIN CARE",
    hospital: "Ohio County Hospital",
    state: "kentucky",
    city: "Hartford",
    phone: "270-298-5445",
    website: "https://ochcares.com/Pain",
    hospitalWebsite: "https://ochcares.com/",
    legacyUrl: "/em_portfolios/ohio-county-pain-care/",
  },
  {
    name: "TWIN LAKES PAIN MANAGEMENT CENTER",
    hospital: "Owensboro Health Twin Lakes Medical Center",
    state: "kentucky",
    city: "Leitchfield",
    phone: "270-259-9405",
    website: "https://www.tlrmc.com/",
    hospitalWebsite: "https://www.owensborohealth.org/ohtlmc",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Owensboro%20Health%20Twin%20Lakes%20Medical%20Center%20Pain%20Management%20Group&query_place_id=ChIJXUceYO1Mb4gROfoUvqzqOl4",
    legacyUrl: "/em_portfolios/twin-lakes-pain-management-center/",
  },
  {
    name: "Houlton Regional Hospital",
    hospital: "Houlton Regional Hospital",
    state: "maine",
    city: "Houlton",
    website: "https://houltonregional.org/",
    hospitalWebsite: "https://houltonregional.org/",
    legacyUrl: "/em_portfolios/houlton-regional-hospital/",
  },
  {
    name: "Northern Maine Medical Center",
    hospital: "Northern Maine Medical Center",
    state: "maine",
    city: "Fort Kent",
    website: "https://nmmc.org/services/outpatient/pain-management/",
    hospitalWebsite: "https://nmmc.org/",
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
    hospitalWebsite:
      "https://locations.beaconhealthsystem.org/mi/allegan/beacon-allegan-formerly-borgess-allegan-hospital",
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
    hospitalWebsite: "https://www.memorialhealthcare.org/",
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
    hospitalWebsite:
      "https://www.mymichigan.org/locations/profile/medicalcenter-westbranch/",
    legacyUrl:
      "/em_portfolios/spine-and-pain-program-at-mymichigan-medical-center-west-branch/",
  },
  {
    name: "Columbus Regional",
    hospital: "Columbus Regional Healthcare System",
    state: "north-carolina",
    city: "Whiteville",
    website: "https://crhealthcare.org/services/pain-management/",
    hospitalWebsite: "https://crhealthcare.org/",
    legacyUrl: "/em_portfolios/columbus-regional/",
  },
  {
    name: "ACRMC Restorative Pain Care",
    hospital: "Adams County Regional Medical Center",
    state: "ohio",
    city: "Seaman",
    phone: "937-386-3099",
    website: "https://acrmc.com/restorative-pain-care/",
    hospitalWebsite: "https://acrmc.com/",
    legacyUrl: "/em_portfolios/acrmc-restorative-pain-care/",
  },
  {
    name: "Avita Pain Management",
    hospital: "Galion Hospital, Avita Health System",
    state: "ohio",
    city: "Galion",
    phone: "419-462-4547",
    website: "https://avitahealth.org/services/pain-management/",
    hospitalWebsite: "https://avitahealth.org/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Avita%20Pain%20Management&query_place_id=ChIJWaXqVAqiOYgRLd2Xa37TK-k",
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
    hospitalWebsite: "https://www.bvhealthsystem.org/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Blanchard%20Valley%20Pain%20Management%20-%20Findlay&query_place_id=ChIJP1L14S-tPogRlppsxJc9MjA",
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
    hospitalWebsite: "https://www.cmhregional.com/",
    legacyUrl: "/em_portfolios/clinton-pain-management-center/",
  },
  {
    name: "Crystal Clinic Pain Management Center",
    hospital: "Crystal Clinic Orthopaedic Center",
    state: "ohio",
    city: "Akron",
    phone: "330-668-6789",
    website: "https://www.crystalclinic.com/services/pain-management",
    hospitalWebsite: "https://www.crystalclinic.com/",
    legacyUrl: "/em_portfolios/crystal-clinic-pain-management-center/",
  },
  {
    name: "Fisher-Titus Pain Management Centers",
    hospital: "Fisher-Titus Medical Center",
    state: "ohio",
    city: "Norwalk",
    phone: "419-660-6901",
    website: "https://www.fishertitus.org/medical-services/pain-management/",
    hospitalWebsite: "https://www.fishertitus.org/",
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
    hospitalWebsite: "https://grandlakehealth.org/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=New%20Day%20Pain%20Management%20Center&query_place_id=ChIJmT4boZhTPogRrihlo2rAu1w",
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
    hospitalWebsite: "https://www.henrycountyhospital.org/",
    legacyUrl: "/em_portfolios/henry-county-pain-management-center/",
  },
  {
    name: "Knox Center for Pain Management",
    hospital: "Knox Community Hospital",
    state: "ohio",
    city: "Mt. Vernon",
    phone: "740-393-9866",
    website: "https://www.kch.org/center-pain-management",
    hospitalWebsite: "https://www.kch.org/",
    legacyUrl: "/em_portfolios/knox-center-for-pain-management/",
  },
  {
    name: "MADISON HEALTH PAIN MANAGEMENT",
    hospital: "Madison Health",
    state: "ohio",
    city: "London",
    phone: "740-845-7660",
    website: "http://www.madison-health.com/painmanagement.php",
    hospitalWebsite: "https://www.madison-health.com/",
    legacyUrl: "/em_portfolios/madison-health-pain-management/",
  },
  {
    name: "MAGRUDER PAIN MANAGEMENT CENTER",
    hospital: "Magruder Hospital",
    state: "ohio",
    city: "Port Clinton",
    phone: "419-732-3972",
    website: "https://www.magruderhospital.com/",
    hospitalWebsite: "https://www.magruderhospital.com/",
    legacyUrl: "/em_portfolios/magruder-pain-management-center/",
  },
  {
    name: "MEMORIAL PAIN SOLUTIONS",
    hospital: "Memorial Hospital",
    state: "ohio",
    city: "Marysville",
    phone: "937-578-4580",
    website: "https://memorialohio.com/services/pain-solutions/",
    hospitalWebsite: "https://memorialohio.com/",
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
    hospitalWebsite: "https://parkview.com/locations/parkview-bryan-hospital",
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
    hospitalWebsite: "https://pauldingcountyhospital.com/",
    legacyUrl: "/em_portfolios/paulding-county-pain-management/",
  },
  {
    name: "Southeastern Pain Management",
    hospital: "OhioHealth Southeastern Medical Center",
    state: "ohio",
    city: "Cambridge",
    website:
      "https://www.ohiohealth.com/locations/hospitals/southeastern-medical-center",
    hospitalWebsite:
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
    hospitalWebsite:
      "https://www.uhhospitals.org/locations/uh-samaritan-medical-center",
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
    hospitalWebsite:
      "https://www.ohiohealth.com/locations/hospitals/van-wert-hospital",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Van%20Wert%20Pain%20Management%20Center&query_place_id=ChIJTRfO5PNrPogRdkn1wOBjdJg",
    legacyUrl: "/em_portfolios/van-wert-county-pain-management-center/",
  },
  {
    name: "WAYNE HEALTH PAIN MANAGEMENT",
    hospital: "Wayne HealthCare",
    state: "ohio",
    city: "Greenville",
    phone: "937-569-7246",
    website: "https://www.waynehealthcare.org/our-services/pain-management/",
    hospitalWebsite: "https://www.waynehealthcare.org/",
    legacyUrl: "/em_portfolios/wayne-health-pain-management/",
  },
  {
    name: "Edgewood Pain Management Center",
    hospital: "Edgewood Surgical Hospital",
    state: "pennsylvania",
    city: "Transfer",
    phone: "724-646-7246",
    website: "https://edgewoodsurgical.com/pain-management-2/",
    hospitalWebsite: "https://edgewoodsurgical.com/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Center%20for%20Spine%20%26%20Pain%20Management%20-%20Edgewood%20Surgical%20Hospital&query_place_id=ChIJJYfpU5O5M4gRw_vE3usY2BM",
    legacyUrl: "/em_portfolios/edgewood-pain-management-center/",
  },
  {
    name: "Hardin Medical Center",
    hospital: "Hardin Medical Center",
    state: "tennessee",
    city: "Savannah",
    website: "https://www.hardinmedicalcenter.org/services",
    hospitalWebsite: "https://www.hardinmedicalcenter.org/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=PIVOT%20Pain%20Management%20Services&query_place_id=ChIJh0MRBLNVfIgRERUdiITG9Ik",
    legacyUrl: "/em_portfolios/hardin-medical-center/",
  },
  {
    name: "RHEA PAIN MANAGEMENT CENTER",
    hospital: "Rhea Medical Center",
    state: "tennessee",
    city: "Dayton",
    phone: "423-285-5220",
    website: "https://rheamedical.org/services/pain-management-center/",
    hospitalWebsite: "https://rheamedical.org/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Rhea%20Medical%20Pain%20Management&query_place_id=ChIJieYd4bShYIgRdbkEnOkByyU",
    legacyUrl: "/em_portfolios/rhea-pain-management-center/",
  },
  {
    name: "Edgerton Hospital Pain & Spine Center",
    hospital: "Edgerton Hospital and Health Services",
    state: "wisconsin",
    city: "Edgerton",
    phone: "608-561-6641",
    website: "https://www.edgertonhospital.com/services/pain-spine",
    hospitalWebsite: "https://www.edgertonhospital.com/",
    googleProfile:
      "https://www.google.com/maps/search/?api=1&query=Edgerton%20Hospital%20-%20Pain%20%26%20Spine%20Center&query_place_id=ChIJx1fG74kVBogRMpzOwXagrPg",
    legacyUrl: "/em_portfolios/edgerton-hospital-pain-spine-center/",
  },
];
