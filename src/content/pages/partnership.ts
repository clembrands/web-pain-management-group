// Draft copy for Home and the Partnership Model section (Phase 3). Written from the live
// site (Home, Why Choose Us, About Us), the Rev 2.0 site map notes, and the build brief.
//
// Rules: no invented numbers, outcomes, or claims. Any fact PMG has not confirmed is a
// {{TBD: ...}} placeholder, which renders highlighted and fails the launch check.
// [text](/path/) is a link. No em dashes.

import {
  growthFocus,
  hospitalChallenges,
  painBurden,
  programNeeds,
  programNeedsIntro,
  type Card,
  type FigureId,
} from "../pmg-deck.ts";

export type Step = { title: string; body: string };

export type Section = {
  id: string;
  title: string;
  paragraphs?: string[];
  points?: string[];
  steps?: Step[];
  // Name of a testimonial in src/content/testimonials.ts.
  quote?: string;
  // A diagram from PMG's deck, shown after the paragraphs and points.
  figure?: FigureId;
  // Cards in a hairline grid, shown after the figure.
  cards?: Card[];
  cardColumns?: 2 | 3;
  numberedCards?: boolean;
  // A comparison table, shown after the paragraphs. Cells are rich text.
  table?: { columns: string[]; rows: string[][] };
  // Paragraphs after the figure, cards, and table.
  after?: string[];
};

export type Media = { src: string; alt: string; caption: string };

export type EditorialContent = {
  eyebrow: string;
  lede: string;
  media?: Media;
  sections: Section[];
  related: string[];
  // Questions from the objections library answered on this page (ids), shown with FAQPage schema.
  faqs?: string[];
  // Glossary term ids used on this page (src/content/glossary.ts).
  terms?: string[];
};

// The four phases appear on Home and on How the Partnership Works.
// Phase names are a draft for PMG to confirm.
export const phases: Step[] = [
  {
    title: "Assess the opportunity",
    body: "PMG and your leadership team look at community need, primary care referral patterns, and current options for pain care.",
  },
  {
    title: "Design the program",
    body: "Using PMG's blueprint, we collaboratively define the center: scope of services, space, staffing, and the referral pathway from your medical staff and community physicians.",
  },
  {
    title: "Build and launch",
    body: "The hospital-based center is designed in a multi-stage process that brings in each hospital department the new service line affects.",
  },
  {
    title: "Manage and grow",
    body: "PMG provides ongoing program management after launch and tracks quantifiable outcomes and results in partnership with you.",
  },
];

// The four elements the live site says PMG provides every partner.
export const pillars: Step[] = [
  {
    title: "Hospital-based model",
    body: "The center is part of your hospital. Your primary care physicians refer into it, and patients stay in the system that already serves them.",
  },
  {
    title: "Balanced treatment approach",
    body: "Pain care that is medically, socially, and financially responsible. [How the model works](/partnership/balanced-pain-treatment/).",
  },
  {
    title: "Program sustainability",
    body: "PMG provides the blueprint and ongoing program management, so the service line keeps running after launch.",
  },
  {
    title: "Quantifiable outcomes and results",
    body: "Every program is measured. [See Results and Outcomes](/results/).",
  },
];

export const patientPath: string[] = [
  "A primary care physician refers the patient to the hospital-based pain management center.",
  "A board-certified, fellowship-trained pain specialist examines and diagnoses the patient.",
  "The patient follows a balanced treatment program.",
  "The PMG model moves the patient through a coordinated care path and to the appropriate resources in your hospital.",
];

export const partnershipPages: Record<string, EditorialContent> = {
  "/partnership/": {
    eyebrow: "For hospital leaders",
    lede: "Pain Management Group partners with health systems and independent hospitals to build and manage hospital-based outpatient pain management centers. Your hospital gets PMG's blueprint and ongoing program management. Your community gets safe, responsible pain care close to home.",
    faqs: [
      "why-not-recruit",
      "other-service-lines",
      "community-hospitals",
      "track-record",
    ],
    sections: [
      {
        id: "why-pain",
        title: "Why Establish Hospital-Based Pain Management?",
        paragraphs: [
          `About ${painBurden.chronic} U.S. adults live with chronic pain, and for ${painBurden.highImpact} of them it limits life or work on most days or every day (${painBurden.source}). Despite the need, many hospitals lack an organized system for pain management.`,
          "A hospital-based pain management center is a pain clinic that is part of the hospital rather than a separate private practice, so patients stay within the hospital's records, referrals, and follow-up care.",
          "A fragmented approach, without the right clinical model, shows up across the hospital as five problems:",
        ],
        cards: hospitalChallenges,
      },
      {
        id: "framework",
        title: "The three pillars of a strong partnership",
        paragraphs: [
          "PMG builds every partnership on three pillars that carry a hospital from fragmented pain management to better patient outcomes.",
        ],
        figure: "framework",
      },
      {
        id: "what-pmg-does",
        title: "What PMG brings to your hospital",
        paragraphs: [
          "PMG gives each partner the blueprint and ongoing program management to grow a high-quality outpatient pain management service line. Every partnership is built on four elements:",
        ],
        steps: pillars,
      },
      {
        id: "what-makes-pmg-different",
        title: "What makes PMG different",
        points: [
          "Programs are managed through data, with close visibility into how each one performs.",
          "PMG tracks quality outcomes, not just procedure volume. The goal is better results for patients.",
          "PMG works only with hospitals, providing pain services to rural communities, and speaks the language of hospital finance and compliance.",
          "Every partner program is led by a board-certified, fellowship-trained pain physician, and advanced practice providers go through a structured education, training, and onboarding process.",
          "The joint venture aligns incentives: what is good for patients is good for the hospital, its providers, the community, and PMG. PMG isn't paid until the hospital is.",
        ],
      },
      {
        id: "patient-path",
        title: "How patients access pain care",
        paragraphs: [
          "The model starts with the physicians your community already trusts and keeps patients in your hospital from referral through treatment. PMG calls it the preferred state for managing pain:",
        ],
        figure: "referral-pathway",
        after: [
          "[See the full partnership process](/partnership/how-it-works/).",
        ],
      },
      {
        id: "track-record",
        title: "Hospitals that partner with PMG",
        paragraphs: [
          "PMG's first hospital partnership began in {{PMG: firstPartnership}}, and Pain Management Group was established as a company in {{PMG: established}}. PMG has {{PMG: partnerships}} hospital partnerships today. [Find partner centers by state](/our-partners/).",
        ],
        quote: "Patrick J. Martin",
      },
    ],
    related: [
      "/partnership/how-it-works/",
      "/partnership/balanced-pain-treatment/",
      "/partnership/financial-model/",
      "/partnership/questions/",
    ],
  },

  "/partnership/how-it-works/": {
    eyebrow: "Partnership Model",
    lede: "A PMG partnership moves through four phases, from the first conversation about your community's needs to a hospital-based pain center that PMG helps manage for the long term.",
    faqs: ["launch-time", "timing", "staffing", "measurement"],
    sections: [
      {
        id: "phases",
        title: "The four phases of a partnership",
        paragraphs: [
          "Most partnerships welcome their first patient within six months of a signed agreement. We work with each hospital to build a timeline that fits local needs and supports timely access to care.",
        ],
        steps: [
          {
            title: phases[0].title,
            body: `${phases[0].body} The goal is a clear answer on whether a hospital-based pain center makes sense for you. [See what to bring to the first conversation](/partnership/financial-model/#first-conversation).`,
          },
          {
            title: phases[1].title,
            body: `${phases[1].body} The partnership is set up as a joint venture governed by three agreements: a management agreement that sets out PMG's management services, a services agreement that sets out the services the hospital provides, and an operating agreement that sets out how the partners work together.`,
          },
          {
            title: phases[2].title,
            body: "PMG leads recruiting and credentialing for the board-certified, fellowship-trained pain specialists and APPs. Providers complete PMG's balanced care model orientation. The hospital-based center opens and medical staff begin referring patients.",
          },
          {
            title: phases[3].title,
            body: "We track each program's performance with a quarterly KPI scorecard. We closely track market growth, patient access and continuity, clinical quality, and financial and operating performance against defined targets, helping us see where the program is on track and where it may need attention. The scorecard draws on iStats, PMG's practice management database, which allows us to closely monitor and respond to challenges as they arise and benchmark results against other PMG sites. To learn more about our data-driven approach, visit [Results and Outcomes](/results/).",
          },
        ],
      },
      {
        id: "patient-path",
        title: "Patient pathway to care",
        paragraphs: [
          "Once the center is open, patients typically follow the same coordinated path to access a balanced pain treatment program:",
        ],
        points: patientPath,
      },
      {
        id: "program-needs",
        title: "What the hospital provides to launch",
        paragraphs: [programNeedsIntro],
        cards: programNeeds,
      },
      {
        id: "responsibilities",
        title: "Who does what",
        paragraphs: [
          "PMG brings the blueprint, providers, and ongoing program management. The hospital brings the facility, its standing in the community, and the referral network.",
        ],
        // Every cell restates copy PMG has already approved elsewhere on the site.
        // Marketing is the one row PMG has not confirmed.
        table: {
          columns: ["", "PMG", "Hospital"],
          rows: [
            [
              "Program management",
              "Provides the blueprint and ongoing program management.",
              "Maintains operational control of the center.",
            ],
            [
              "Facility and equipment",
              "Helps define the space and scope of services during program design.",
              "Provides the facility. The joint venture leases underused hospital space and the equipment it needs from the hospital.",
            ],
            [
              "Physicians and APPs",
              "Recruits and employs APPs and board-certified, fellowship-trained pain physicians.",
              "Grants privileges through its medical staff process.",
            ],
            [
              "Credentialing",
              "Handles insurance credentialing, focused on networks that align with the hospital's local payor mix, and supports providers applying for privileges.",
              "Runs the medical staff process that providers apply through.",
            ],
            [
              "Referrals",
              "Runs referral management and reporting.",
              "Brings its standing in the community and the referral network.",
            ],
            [
              "Quality and reporting",
              "Tracks quality and exception metrics, financial benchmarking, and chart audits, and maintains the training resources and operations manual.",
              "Receives the program's financial benchmarks from PMG each quarter.",
            ],
            [
              "Billing",
              "Typically bills for and carries the financial risk of the providers' professional services.",
              "Bills the facility fees.",
            ],
            [
              "Marketing",
              "{{TBD: who leads marketing for the center, and what each side contributes}}",
              "",
            ],
          ],
        },
        after: ["[See the financial model](/partnership/financial-model/)."],
      },
      {
        id: "built-to-last",
        title: "Built to last beyond launch",
        paragraphs: [
          "Program sustainability is one of the four elements of every PMG partnership. Over the past two years, PMG reports {{PMG: partnerRetention}} partner retention. Learn more about our partnership model on [What Hospital Leaders Ask](/partnership/questions/).",
        ],
        quote: "Patrick J. Martin",
      },
    ],
    related: [
      "/partnership/financial-model/",
      "/partnership/balanced-pain-treatment/",
      "/partnership/questions/",
    ],
  },

  "/partnership/balanced-pain-treatment/": {
    eyebrow: "Partnership Model",
    lede: "Balanced Pain Treatment is PMG's model for pain care that is medically responsible for patients, socially responsible for communities, and financially responsible for the hospitals that provide it. PMG's partner centers are Balanced Pain Treatment Centers.",
    faqs: [
      "responsible-care",
      "other-service-lines",
      "compliance",
      "measurement",
    ],
    terms: ["multimodal", "interventional-pain", "fellowship-trained", "app"],
    sections: [
      {
        id: "medically",
        title: "Medically responsible",
        paragraphs: [
          "Before treatment begins, a board-certified, fellowship-trained pain specialist examines and diagnoses each patient. The patient then follows a balanced treatment program from a physician-led team.",
          "A balanced plan combines interventional procedures, performed with the hospital's procedure staff, and medication management when appropriate, safe, and evidence-based, with the rest of the hospital's services: physical and occupational therapy, behavioral health, lab work, and imaging.",
          "Patients and families can read about the conditions, procedures, and medications involved in the [Pain Education library](/pain-education/).",
        ],
      },
      {
        id: "care-network",
        title: "Pain management's role in the hospital",
        paragraphs: [
          "The pain center sits at the middle of the hospital's care, not beside it. Patients arrive from primary care and other physicians, and the center sends them on to the services that help them recover, with two-way referrals to the surgical and specialty services that share their care.",
        ],
        figure: "care-network",
      },
      {
        id: "monitored",
        title: "Safety checked every quarter",
        paragraphs: [
          "PMG audits a fixed number of patient charts at every partner center each quarter to confirm patient safety and compliance standards are met. A chart audit checks that:",
        ],
        points: [
          "State prescription monitoring program checks are complete",
          "Risk screening tools are complete",
          "Urine drug screens are complete",
          "Naloxone is offered alongside opioid prescriptions",
          "Prescribing levels are measured against PMG targets",
        ],
        after: [
          "PMG also audits a fixed number of procedure time-outs each quarter, from the provider's verification of consent and site before the procedure, to the time-out itself, to the team's confirmation of site and level against the schedule.",
        ],
      },
      {
        id: "socially",
        title: "Socially responsible",
        paragraphs: [
          "PMG exists to help hospitals better serve their communities by providing safe and responsible pain treatment. An organized program is designed to answer the problems hospitals see without one:",
        ],
        cards: hospitalChallenges,
      },
      {
        id: "financially",
        title: "Financially responsible",
        paragraphs: [
          "A pain program has to sustain itself to keep serving the community. The PMG model moves patients through a coordinated care path and directs them to the appropriate resources in your hospital, which drives downstream revenue back to the hospital. PMG focuses on three things to grow outpatient volume:",
        ],
        cards: growthFocus,
        after: [
          "See how the economics are structured on [Partnership and Financial Model](/partnership/financial-model/).",
        ],
      },
      {
        id: "measured",
        title: "Measured, not assumed",
        paragraphs: [
          "Quantifiable outcomes and results are part of the model. Each program's quality report covers never events, inappropriate emergency department use, compliance measures, patient experience, and patient-reported pain improvement by procedure, benchmarked against the PMG average. [See what PMG reports](/results/).",
        ],
      },
    ],
    related: [
      "/partnership/how-it-works/",
      "/partnership/financial-model/",
      "/partnership/questions/",
    ],
  },

  "/partnership/financial-model/": {
    eyebrow: "Partnership Model",
    lede: "PMG partnerships are structured as joint ventures between the hospital and PMG. This page explains the structure in plain terms. Numbers for your hospital come from a conversation with your team.",
    faqs: ["structure", "investment", "revenue", "paid-last", "break-even"],
    terms: [
      "joint-venture",
      "split-bill",
      "break-even",
      "payer-mix",
      "encounter",
    ],
    sections: [
      {
        id: "structure",
        title: "How the joint venture is structured",
        paragraphs: [
          "Each partnership is a joint venture in which the hospital owns {{PMG: hospitalEquity}} and PMG owns {{PMG: pmgEquity}}. All revenue and expenses of direct patient care run through the joint venture, and the hospital maintains operational control.",
          "The joint venture is governed by three agreements: a management agreement that sets out PMG's management services, a services agreement that sets out the services the hospital provides, and an operating agreement that sets out how the partners work together.",
          "The pain management center itself is hospital-based, and your primary care physicians refer patients into it.",
        ],
      },
      {
        id: "investment",
        title: "What the hospital invests",
        paragraphs: [
          // Cole McMath, PMG, Pastel comment, Dec 17, 2026.
          "Limited capital investment. PMG programs are designed to launch with a small footprint, leveraging existing hospital space, equipment, and support services. A typical program requires just one procedure room and four exam rooms. [See the full list of program requirements](/partnership/how-it-works/#program-needs).",
          "The joint venture typically leases underutilized space and existing equipment from the hospital, minimizing the need for new capital expenditures while generating revenue from existing hospital assets.",
          "Programs launch lean and scale as patient demand grows. Startup investment primarily covers staffing expenses prior to revenue generation, medical supplies, working capital, and any necessary equipment the hospital does not already have. PMG provides the expertise, infrastructure, and operational resources to launch, manage, and grow the program.",
          "During the initial assessment, PMG works with hospital leadership to develop a hospital-specific financial projection outlining the anticipated startup investment, operating expenses, and expected return.",
        ],
      },
      {
        id: "revenue",
        title: "Where the revenue comes from",
        paragraphs: [
          "The center earns revenue from outpatient pain management services. Partnerships typically use the Medicare split-bill model: the hospital bills the facility fees, and PMG bills the professional fees and carries their financial risk. The joint venture shares all revenue and expenses of direct patient care.",
          "The hospital keeps all downstream revenue, such as lab, imaging, and physical therapy.",
          "The PMG model also moves patients through a coordinated care path and directs them to the appropriate resources in your hospital, which drives downstream revenue back to the hospital: physical and occupational therapy, lab services, radiology, behavioral health, and specialty referrals to orthopedics, neurology, and neurosurgery.",
        ],
      },
      {
        id: "shared-results",
        title: "How results are shared",
        paragraphs: [
          "PMG is paid in two ways: a modest management fee for its services, and its {{PMG: pmgEquity}} share of the joint venture's excess cash distributions. The hospital receives the other {{PMG: hospitalEquity}}.",
          "PMG is not paid from professional fees. Its compensation comes from the joint venture, which the hospital's facility fees fund.",
          "And PMG is paid last. Until the joint venture has paid the hospital for all of its costs, such as space and equipment leases, staff salaries and benefits, and hospital-purchased services, PMG receives nothing. PMG earns its share only when the program is working for the hospital.",
        ],
      },
      {
        id: "break-even",
        title: "When the program breaks even",
        paragraphs: [
          "Across PMG partnerships, a new program typically breaks even {{SAMPLE: breakEven}} of opening. For any one hospital, the answer depends on primary care referral volume, payor mix, and staffing.",
        ],
      },
      {
        id: "financial-reporting",
        title: "How the finances are reported",
        paragraphs: [
          "Each quarter, PMG reports the program's financial benchmarks to the partner hospital: encounters, charges and revenue per encounter, expenses, and net operating margin, alongside net operating income against budget on the program's KPI scorecard.",
        ],
      },
      {
        id: "first-conversation",
        title: "What to bring to the first conversation",
        paragraphs: [
          "These inputs make a hospital-specific evaluation possible:",
        ],
        points: [
          "Primary care referral volume and patterns",
          "The pain services you offer today, and where pain patients go now, including the emergency department",
          "Available clinic space and procedure capacity",
          "Payor mix",
        ],
      },
    ],
    related: [
      "/partnership/questions/",
      "/partnership/how-it-works/",
      "/results/",
    ],
  },
};

// /partnership/questions/. Each question is worded the way a hospital CEO or CFO asks it,
// and the first sentence of the answer answers it directly. Draft for review with PMG.
export type Question = { id: string; question: string; answer: string[] };

export const hospitalLeaderQuestions: Question[] = [
  {
    id: "why-not-recruit",
    question:
      "Why partner with PMG instead of recruiting a pain physician ourselves?",
    answer: [
      "Because a physician is only one part of a pain program: PMG brings the blueprint and ongoing program management that turn a specialist into a sustainable service line.",
      "That means a hospital-based model, a balanced treatment approach, a referral path from your primary care physicians, and quantifiable outcomes. PMG also runs the systems a single physician can't: reliable referral and schedule management, systematic market capture strategy, patient safety and clinical quality audits, financial benchmarking across the PMG network, along with accountability for clinical protocols.",
      "Additionally, PMG typically carries the financial risk for the physician and APPs which makes creating a financially responsible pain program within reach for hospitals of all sizes.",
      "PMG's recruiting and credentialing teams help protect continuity of care when a provider transition occurs. We draw on a vetted network and look for providers who fit the needs of the community and can contribute to its broader medical community, so patients can continue accessing care from someone who's prepared to serve them well.",
    ],
  },
  {
    id: "structure",
    question: "How is a PMG partnership structured?",
    answer: [
      "As a joint venture in which your hospital owns {{PMG: hospitalEquity}} and PMG owns {{PMG: pmgEquity}}, and your hospital maintains operational control.",
      "All revenue and expenses of direct patient care run through the joint venture, and the hospital keeps all downstream revenue, such as lab, imaging, and physical therapy. Three agreements govern the partnership: a management agreement for PMG's services, a services agreement for the services the hospital provides, and an operating agreement for how the partners work together.",
      "[Partnership and Financial Model](/partnership/financial-model/) explains the structure in plain terms.",
    ],
  },
  {
    id: "investment",
    question: "What does the hospital have to invest to launch the program?",
    answer: [
      "Limited capital: a PMG program launches with a small footprint using mostly existing hospital resources, such as underused space, one procedure room, four exam rooms, a C-arm, and radiofrequency ablation equipment.",
      "{{TBD: typical hospital startup investment and what it covers, confirmed by PMG}}. [See what a program needs](/partnership/how-it-works/#program-needs).",
    ],
  },
  {
    id: "launch-time",
    question: "How long does it take to launch a program?",
    answer: [
      "Most partnerships welcome their first patient within six months of a signed agreement.",
      "We work with each hospital to build a timeline that fits local needs and supports timely access to care. [See the four phases](/partnership/how-it-works/).",
    ],
  },
  {
    id: "break-even",
    question: "How long until the program breaks even?",
    answer: [
      "A new program typically breaks even {{SAMPLE: breakEven}} of opening.",
      "The main drivers are primary care referral volume, payor mix, and how quickly clinic schedules fill.",
    ],
  },
  {
    id: "revenue",
    question: "How does the program make money for the hospital?",
    answer: [
      "Through outpatient pain management services at the hospital-based center, and the downstream services those patients receive in your hospital.",
      "The PMG model moves patients through a coordinated care path and directs them to the appropriate resources in your hospital, such as physical therapy, imaging, lab services, and specialty care, instead of losing them to other systems. The hospital keeps all of that downstream revenue.",
      "Under the Medicare split-bill model most partnerships use, the hospital bills the facility fees, PMG bills the professional fees and carries their risk, and the joint venture shares all revenue and expenses of direct patient care. [See the financial model](/partnership/financial-model/).",
    ],
  },
  {
    id: "control",
    question: "Will the center carry our name, and who makes the decisions?",
    answer: [
      "Partner centers carry the hospital's name and with {{PMG: hospitalEquity}} equity in the joint venture, the hospital maintains operational control.",
      "See every partner center on [Our Partners](/our-partners/).",
    ],
  },
  {
    id: "staffing",
    question: "Who recruits and employs the physicians and APPs?",
    answer: [
      "PMG recruits and employs APPs and board-certified, fellowship-trained pain physicians who staff the program. We also handle insurance credentialing, focusing on insurance networks that align with the hospital's local payor mix. Additionally, with PMG support, providers apply for privileges through the hospital's medical staff process.",
      "For more information about how physicians and APPs contribute to care, visit [For Providers](/providers/).",
    ],
  },
  {
    id: "responsible-care",
    question:
      "How do you keep pain care, including opioid prescribing, responsible?",
    answer: [
      "Every PMG partner center follows the Balanced Pain Treatment model, which is built to be medically, socially, and financially responsible.",
      "Medication is managed when appropriate, safe, and evidence-based, as one part of a plan that includes procedures and other hospital services. Each quarter PMG audits a fixed number of charts at every center, checking prescription monitoring, risk screening, drug screens, whether naloxone is offered alongside opioid prescriptions, and prescribing levels against PMG targets. [The Balanced Pain Treatment Model](/partnership/balanced-pain-treatment/) explains the approach.",
    ],
  },
  {
    id: "measurement",
    question: "How will we know whether the program is working?",
    answer: [
      "By its numbers: every program has a quarterly KPI scorecard covering market capture, quality, provider effectiveness, and net operating income, each against a target.",
      "The scorecard is built from iStats, PMG's program data system, with consistent definitions and benchmarking against PMG's other sites. Behind it sit referral, quality, pain improvement, audit, productivity, and financial reports. See them on [Results and Outcomes](/results/).",
    ],
  },
  {
    id: "community-hospitals",
    question: "Will this work at a community hospital our size?",
    answer: [
      "Yes. PMG designs each program around the community it serves, including local patient needs, hospital resources, referral patterns, and growth goals.",
      "A program can begin with a focused footprint and make use of existing hospital resources, then adapt as demand changes.",
      "PMG partners with both independent hospitals and larger health systems. The right model depends on your community, not the size of your hospital. You can browse our partners by state on [Our Partners](/our-partners/).",
    ],
  },
  {
    id: "track-record",
    question: "How long has PMG been doing this, and do hospitals stay?",
    answer: [
      "PMG's first hospital partnership began in {{PMG: firstPartnership}}, and Pain Management Group was established in {{PMG: established}}. PMG reports {{PMG: partnerRetention}} partner retention over the past two years. The average partnership has run {{SAMPLE: avgPartnershipYears}}.",
      "Patrick J. Martin of Fisher-Titus Medical Center says the hospital started its program with PMG in 2009. [Read what partner leaders say](/results/testimonials/).",
    ],
  },
  {
    id: "other-service-lines",
    question:
      "Will a pain program take business from our orthopedics or primary care physicians?",
    answer: [
      "It is built to do the opposite: the pain center refers patients on to your other services, and works with orthopedics, neurology, and neurosurgery through two-way referrals and shared care plans.",
      "Primary care physicians refer patients into the hospital's own pain center, which sends them on to physical and occupational therapy, lab services, radiology, behavioral health, and specialty care as needed. Patients stay within your hospital from referral through treatment. [See pain management's role in the hospital](/partnership/balanced-pain-treatment/#care-network).",
    ],
  },
  {
    id: "compliance",
    question:
      "How does the partnership handle compliance, including Stark law, opioid scrutiny, and billing?",
    answer: [
      "Regulatory compliance is one of the three pillars of every PMG partnership: safe, high-quality care that keeps pace as federal and state requirements change. Each quarter PMG audits a fixed number of charts and procedure time-outs at every center, and iStats supports MIPS reporting.",
      "{{TBD: how the joint venture is structured for Stark and anti-kickback compliance, and how documentation and billing are reviewed}}. PMG works only with hospitals and knows the compliance questions hospital leaders ask. [Read how PMG keeps pain care responsible](/partnership/balanced-pain-treatment/#monitored).",
    ],
  },
  {
    id: "timing",
    question:
      "We have other priorities right now. When does it make sense to start?",
    answer: [
      "It can make sense to start with a conversation, even if there are competing priorities. The first phase helps determine whether a pain management program fits your community's needs and that can inform where it belongs among your list of priorities. The assessment focuses on your community's need and where pain patients go today, using information your team already has where possible. It gives you a clearer picture before the hospital commits to a program or any open date for patient care.",
      "If you decide to move forward, the program launches in phases, starting small and using mostly existing hospital resources. [See the four phases](/partnership/how-it-works/).",
    ],
  },
  {
    id: "paid-last",
    question: "When does PMG get paid?",
    answer: [
      "Only after your hospital does. Until the joint venture has paid the hospital for all of its costs, such as space and equipment leases, staff salaries and benefits, and hospital-purchased services, PMG does not see a dime.",
      "That is what aligned incentives mean in practice: PMG is a partner, not a vendor, and it earns its share only when the program is working for the hospital. [See how results are shared](/partnership/financial-model/#shared-results).",
    ],
  },
];

// The four questions previewed on Home.
export const homeQuestionIds = [
  "why-not-recruit",
  "structure",
  "control",
  "community-hospitals",
];
