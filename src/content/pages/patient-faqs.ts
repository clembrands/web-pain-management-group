import type { Question } from "./partnership.ts";

// Questions for patients and families, shown once on Find a Clinic. They were repeated on
// the ten state pages until PMG asked to keep patient content under For Patients (call of
// Dec 29, 2026). Each answer restates facts already on the site: the centers are hospital
// services, patients arrive by referral from primary care, and appointments are made
// directly with the center.
export const patientFaqs: Question[] = [
  {
    id: "appointment",
    question: "How do I make an appointment at a PMG partner center?",
    answer: [
      "Appointments are made directly with the hospital pain management center, not through PMG. Every center is listed on this page, with its phone number where the directory has one. Each state's page also links to the hospital websites.",
    ],
  },
  {
    id: "referral",
    question: "Do I need a referral?",
    answer: [
      "Most patients are referred by their primary care physician, who sends records to the center and receives the results of treatment. Ask your physician about a referral, or contact the center to learn how it accepts new patients.",
    ],
  },
  {
    id: "hospital",
    question: "Is the pain management center part of the hospital?",
    answer: [
      "Yes. Every PMG partner center is a service of its hospital and carries the hospital's name. Your care stays within the hospital's records and follow-up, and the center works with the other services your hospital offers.",
    ],
  },
];
