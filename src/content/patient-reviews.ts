// Google reviews of PMG partner pain centers, for the Patient Testimonials page (agreed with
// Cole McMath, call of Dec 29, 2026). Each is a whole five-star review, word for word,
// spelling and punctuation included, read on the pain center's own Google profile on
// Dec 29, 2026 (inventory/patient-reviews.csv lists where). Reviews that name a person or
// give health details are left out, and reviewers are never named.

export type PatientReview = {
  // The center's `name` in legacy/partners.ts.
  partner: string;
  clinic: string;
  location: string;
  quote: string;
};

// How every review is credited, ahead of the pain center's name.
export const patientReviewLabel = "Google review";

export const patientReviews: PatientReview[] = [
  {
    partner: "Blanchard Valley Pain Management Centers",
    clinic: "Blanchard Valley Pain Management",
    location: "Findlay, OH",
    quote:
      "Everyone was very nice, helpful, listened and provided great care to me. I am grateful to have such good people helping me through this difficult time. They provided detailed explanations of the situation and had a treatment plan lined up for changes. I appreciate everything they have done to help me so far, outstanding staff. Thank you so much!!!!",
  },
  {
    partner: "Hancock Pain Management",
    clinic: "Hancock Pain Management Center",
    location: "Greenfield, IN",
    quote:
      "A great place to go. The staff is very caring and informative every step of the way. I would definitely recommend this facility and the doctors and staff to anyone.",
  },
  {
    partner: "Avita Pain Management",
    clinic: "Avita Pain Management",
    location: "Galion, OH",
    quote:
      "I can’t say one bad thing about the services and people here. They are wonderful, friendly and they treat you like you matter and not like a number.",
  },
  {
    partner: "Hardin Medical Center",
    clinic: "PIVOT Pain Management Services",
    location: "Savannah, TN",
    quote: "Best place to go!! Love the staff & the doctor… excellent place",
  },
  {
    partner: "RHEA PAIN MANAGEMENT CENTER",
    clinic: "Rhea Medical Pain Management",
    location: "Dayton, TN",
    quote: "Great service from the front staff to the Doctor in the back",
  },
  {
    partner: "Edgewood Pain Management Center",
    clinic: "Center for Spine & Pain Management, Edgewood Surgical Hospital",
    location: "Transfer, PA",
    quote: "Impressive medical treatment facility with care giving staff.",
  },
  {
    partner: "Grand Lake PAIN MANAGEMENT CENTER",
    clinic: "New Day Pain Management Center",
    location: "St. Marys, OH",
    quote: "Very nice people work here always welcoming and pleasant.",
  },
  {
    partner: "VAN WERT COUNTY PAIN MANAGEMENT CENTER",
    clinic: "Van Wert Pain Management Center",
    location: "Van Wert, OH",
    quote: "Excellent front office staff, nurses, and Doctors.",
  },
  {
    partner: "TWIN LAKES PAIN MANAGEMENT CENTER",
    clinic: "Twin Lakes Pain Management",
    location: "Leitchfield, KY",
    quote: "Great people, always a pleasant experience.",
  },
];
