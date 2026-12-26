/**
 * English display text for the packages catalogue.
 *
 * `src/data/packages.ts` is the single source of truth for the packages and
 * stays exactly as supplied — Arabic, since the documents being sold are
 * Arabic. This file only carries the English wording used by `/en/packages`
 * and `/en/packages/[slug]`, keyed by the same slugs and sector keys, so the
 * English pages read as English without touching the data file or the Arabic
 * pages.
 */

export const sectorLabelsEn: Record<string, string> = {
  'real-estate': 'Real Estate',
  startups: 'Startups',
  medical: 'Medical',
  companies: 'Companies',
  commerce: 'Trade & Expansion',
  tech: 'Technology & Content',
  restaurants: 'Restaurants & Cafés',
  education: 'Education & Training',
  energy: 'Energy',
  ngo: 'Civil Society',
}

type PackageTranslation = {
  title: string
  tagline: string
  audience: string
  contents: string[]
  bonus: string | null
}

export const packagesEn: Record<string, PackageTranslation> = {
  'real-estate-encyclopedia': {
    title: 'The Complete Real Estate Law Encyclopedia',
    tagline:
      'Every document you need in real-estate work, from reservation through registration and from leasing through eviction, with the legal basis for every clause.',
    audience:
      'Real-estate offices and brokers, developers, landlords, and lawyers working on real-estate transactions in Egypt.',
    contents: [
      'Sale contracts (5): initial sale for a cash price, instalment sale with retention of title, off-plan unit, bare land, final absolute sale',
      'Reservation, assignment and mutual rescission (4): reservation against a deposit, unit assignment, mutual rescission and release, reservation request to a developer',
      'Lease contracts (5): residential, commercial shop, administrative unit, furnished short-term, renewal and amendment annex',
      'Brokerage and marketing (3): exclusive mandate, non-exclusive brokerage, cooperation and commission-sharing between two offices',
      'Development and contracting (4): land-for-units participation, construction contract, fit-out contract, real-estate project management',
      'Partnership and investment (2): real-estate investment participation, amicable partition of jointly owned property',
      'Notices and minutes (6): instalment arrears notice, eviction notice, rent arrears notice, handover notice, handover and receipt minutes, inspection and condition minutes',
      'Powers of attorney and declarations (4): special power of attorney to sell, receipt and release declaration, non-disturbance declaration, undertaking to sign the final contract',
      '4 contracts in English',
      'User guide and index',
    ],
    bonus: 'Excel sheet for managing rents and units',
  },

  'startup-complete': {
    title: 'The Complete Legal Package for Startups',
    tagline:
      'The investment, founder, team and intellectual-property documents any startup needs before it sits down with an investor, in Arabic and with English versions of the four key agreements.',
    audience:
      'Founders, entrepreneurs and startups in Egypt, before or after an investment round, and the lawyers who work with them.',
    contents: [
      'Investment documents (3): term sheet, SAFE (simple agreement for future equity), convertible loan agreement',
      'Founders and shareholders (3): founders’ agreement with vesting, shareholders’ agreement (SHA), employee stock-option plan (ESOP) and grant letter',
      'Team and intellectual property (4): non-disclosure agreement with an investor (NDA), first-employee employment contract, freelance developer contract with IP assignment, assignment of IP from the founder to the company',
      'Company resolutions: capital increase and investor entry',
      'Founder’s guide: before you meet an investor',
      '4 agreements in English: term sheet, SAFE, convertible loan, shareholders’ agreement',
      'Cover, index and user guide',
    ],
    bonus: 'Excel sheet for the cap table',
  },

  'clinic-owner': {
    title: 'The Complete Legal Package for Clinic and Medical Centre Owners',
    tagline:
      'Contracts for everyone who works with you, consents and declarations that protect you against any complaint, operating policies, and a practical guide to licensing and compulsory insurance, updated to Medical Liability Law 13/2025 and Labour Law 14/2025.',
    audience:
      'Owners of clinics and medical centres in Egypt, including dental, cosmetic and surgical clinics.',
    contents: [
      'Staff and operating contracts (6): resident doctor, visiting doctor on a percentage basis, partnership to establish a clinic, nursing, medical or administrative technician, clinic management and operation',
      'Consents and operating policies (7): general informed consent, high-risk specialty annexes, refusal of treatment, discharge on the patient’s responsibility, medical-file and data-protection policy, internal regulations and penalties, patient-rights and complaints charter',
      'Practical guide: licensing step by step, compulsory insurance against medical errors, what to do when a complaint is filed, annual checklist',
      'Cover, index and user guide',
    ],
    bonus:
      'Clinic management Excel system (patients, appointments, revenue, each doctor’s share, expenses, payroll, monthly summary dashboard)',
  },

  'corporate-governance': {
    title: 'The Complete Legal Package for Corporate Governance',
    tagline:
      '13 interlocking governance documents built on Companies Law 159/1981 that move your company from management by trust to written rules the bank and the investor ask for. A charter, regulations and policies ready for adoption, plus minutes and resolutions for general assemblies, the board, LLC partners and single-shareholder companies.',
    audience:
      'Joint-stock companies, limited liability companies and single-shareholder companies, and legal-affairs managers and company secretaries.',
    contents: [
      'Internal governance charter',
      'Board of directors and company-secretariat regulations',
      'Authority-delegation policy and matrix, plus the signing-delegation resolution',
      'Conflict-of-interest and related-party policy, with disclosure forms',
      'Procurement and supplier-contracting policy, with request, comparison and receipt forms',
      'Whistleblowing and whistleblower-protection policy',
      'Code of conduct and anti-bribery and anti-corruption rules, with the supplier clause',
      'Ordinary general assembly invitation and minutes (complete, with proxies and attendance sheet)',
      'Extraordinary general assembly invitation and minutes (capital increase and amendment of the articles)',
      'Board minutes and written resolution by circulation',
      'LLC partners’ assembly minutes and sole-shareholder resolution',
      'Bank of 15 ready resolutions, plus the official extract form banks ask for',
      'Records policy and retention periods, plus a data-room index',
      'Practical guide: implementing it in 90 days, and the annual compliance calendar',
    ],
    bonus:
      'Excel sheet for the register of resolutions, delegations, conflicts of interest, licences and shareholders, with expiry alerts',
  },

  'data-protection': {
    title: 'The Complete Legal Package for Personal Data Protection',
    tagline:
      'A full compliance system for Data Protection Law 151/2020 and its executive regulations 816/2025, now that the grace period ended in November 2026 and full enforcement has begun, with fines reaching EGP 5 million. 12 documents drafted on the Egyptian text rather than translated, plus a guide setting out which licence you need and a 60-day compliance plan.',
    audience:
      'Any company, website or app that collects customer or employee data in Egypt, and data-protection officers.',
    contents: [
      'Privacy policy for the website and the app',
      'Internal data-protection and information-security policy, with a staff acknowledgement',
      'Cookie policy and consent-banner wording, plus a CCTV notice and policy',
      'Data-processing agreement between controller and processor, with the security annex',
      'Cross-border transfer and controller-to-controller data-sharing agreement',
      'Decision appointing the data-protection officer, job description and external DPO contract',
      'Consent forms: general, sensitive data, children, electronic marketing, withdrawal',
      'Data-subject request forms, with reply and identity-verification letters',
      'Record of processing activities, with 5 worked examples',
      'Processing impact and risk assessment form',
      'Data-breach response plan (72 hours), with reporting forms for the regulator and for data subjects',
      'Compliance guide: licence types, penalties table and a 30-point checklist',
    ],
    bonus:
      'Excel compliance sheet: processing register, requests with automatic deadlines, breaches with a 72-hour counter, processors, and a compliance percentage',
  },

  'franchise-agency-distribution': {
    title: 'The Complete Legal Package for Franchising, Agency and Distribution',
    tagline:
      '12 documents covering the whole expansion cycle — franchise, distribution, commercial agency, brand licensing and technology transfer — from the letter of intent to the termination and settlement agreement. Drafted on Commercial Law 17/1999, Intellectual Property Law 82/2002 and Law 120/1982, and aligned with the new Competition Law 163/2026.',
    audience:
      'Brand owners who want to expand through branches or distributors, and investors taking on a franchise or an agency.',
    contents: [
      'Full commercial franchise agreement',
      'Pre-contractual disclosure document, with a receipt acknowledgement',
      'Letter of intent and area reservation with a confidentiality undertaking',
      'Multi-outlet area development agreement with an opening schedule',
      'Exclusive distribution agreement with minimum purchase commitments',
      'Non-exclusive authorised-distributor agreement',
      'Commercial agency agreement with the requirements for entry in the agents’ register',
      'Commercial brokerage agreement on commission, with a protected-customers register',
      'Trademark licence with quality control and publication of the licence',
      'Technology and know-how transfer agreement, with acceptance minutes',
      'Breach notice, termination notice, and a termination, settlement, handover and release agreement',
      'Practical guide: choosing the shape of the relationship, registration, the new competition law, royalty taxes, a 12-point checklist',
    ],
    bonus:
      'Excel sheet for royalties, marketing fees and taxes (resident and non-resident), plus a branch and distributor register with expiry alerts',
  },

  'labor-hr': {
    title: 'The Complete Legal Package for Employment and HR',
    tagline:
      'A complete 15-document system for employers and HR managers, drafted on the new Labour Law No. 14 of 2025, from the offer letter to the final settlement. Penalties regulations ready to file with the labour office, investigation forms that stop a penalty being overturned, and contracts that avoid dismissal and compensation mistakes.',
    audience: 'Employers and HR managers in any establishment in Egypt.',
    contents: [
      'Job offer letter, with an equipment-custody receipt form',
      'Open-ended employment contract (with job description)',
      'Fixed-term employment contract with a renewal annex',
      'Remote / part-time / flexible / job-sharing contract (Articles 96–100)',
      'Confidentiality, non-compete and non-solicitation agreement',
      'Work organisation and penalties regulations, with a 32-offence schedule',
      'Attendance, leave and overtime policy (with request forms)',
      'Code of conduct and anti-harassment and anti-discrimination rules',
      'Verbal warning and written warning',
      'Investigation notice, administrative investigation minutes and findings memo',
      'Penalty decision, and the memo requesting dismissal before the labour court',
      'Absence notice (Article 166) and the decision deeming the employee to have resigned',
      'Termination and non-renewal notice, and acceptance of resignation',
      'Handover minutes, final settlement and experience certificate',
      'Practical guide for employers (the 10 most dangerous mistakes)',
    ],
    bonus: 'Excel sheet for payroll, leave and penalties with automatic formulas',
  },

  'software-ip': {
    title: 'The Complete Legal Package for Software, Apps and Intellectual Property',
    tagline:
      'In software you own what a written contract proves. Development, licensing and maintenance contracts that transfer ownership of the code on the terms intellectual-property law requires (Article 149), SaaS terms of service and a service-level agreement, protection for trade secrets and code, and a guide and checklist before an investment or a sale.',
    audience:
      'Software and app companies, SaaS platforms, freelance developers and technology project owners.',
    contents: [
      'Custom software and app development contract (milestones, acceptance, code delivery)',
      'Freelance developer contract, local or overseas',
      'Terms of service for a cloud platform (SaaS)',
      'Service-level agreement (SLA) with availability, resolution times and credits',
      'Software licence agreement (perpetual or annual)',
      'Maintenance and technical-support contract on an hours-bank basis',
      'Mutual technical non-disclosure agreement (NDA)',
      'Intellectual-property assignment agreement, with staff and developer waivers',
      'Source-code escrow agreement',
      'Acceptable-use policy',
      'App privacy policy, with a data-processing agreement (DPA)',
      'Practical guide: who owns the code, ITIDA deposit, open-source licences, cybercrime, pre-investment due diligence',
    ],
    bonus:
      'An Excel register of software assets that classifies open-source licence risk and flags missing assignments and accounts not registered in the company’s name',
  },

  'import-export': {
    title: 'The Complete Legal Package for Import, Export and International Trade',
    tagline:
      'An international deal is won or lost on paper before the goods move. Sale, distribution, agency and brokerage contracts aligned with the CISG and Incoterms 2020, protection for intermediaries, clearance and shipping contracts, payment and letter-of-credit clauses, and a practical guide to the importers’ register and ACI.',
    audience: 'Importers, exporters, brokers, and shipping and customs-clearance agents in Egypt.',
    contents: [
      'International sale of goods contract (Incoterms 2020, payment, inspection, arbitration)',
      'General conditions of international supply, with a proforma invoice and purchase-order form',
      'Exclusive distribution agreement for foreign products in Egypt',
      'Commission agency agreement for importing through a registered importer',
      'International commercial brokerage agreement against commission',
      'Import-deal financing and profit-sharing agreement',
      'Non-circumvention and non-disclosure agreement for intermediaries (NCNDA)',
      'Customs-clearance and inland-transport contract',
      'International shipping contract with a freight forwarder',
      'International payment terms, with a letter-of-credit instruction form',
      '7 correspondence forms: letter of intent, binding offer, notice of defects, grace period and termination, compensation, force majeure, insurance',
      'Practical guide: the importers’ register and its new 2026 rules, the exporters’ register, ACI and Nafeza, Incoterms, landed cost',
    ],
    bonus:
      'An Excel landed-cost and selling-price calculator, plus shipment tracking with ACI, container free-time and defect-notice alerts',
  },

  ecommerce: {
    title: 'The Complete Legal Package for E-commerce and Online Stores',
    tagline:
      'Everything an online store or a social-media seller needs to operate legally: published policies that comply with the Consumer Protection Law (a 14-day right of withdrawal and refunds within 7 days), watertight contracts with every partner, and a practical guide to registration and tax.',
    audience:
      'Owners of online stores and of Facebook and Instagram shops, and sellers on marketplace platforms.',
    contents: [
      'General terms and conditions for the store',
      'Exchange, return and right-of-withdrawal policy',
      'Privacy and cookie policy, with a record of processing activities',
      'Shipping, delivery and cash-on-delivery policy',
      'Courier and delivery contract, with collection of the order value',
      'Product supply contract with a supplier or a factory',
      'Affiliate marketing agreement with marketers and influencers',
      'Seller onboarding agreement for a marketplace platform',
      'Store design and build contract (code and domain in your name)',
      'Storage and order-fulfilment contract',
      '8 day-to-day operational forms (order confirmation, return request, returned-item inspection, complaint reply, product recall…)',
      'Practical guide to registering the store: registration, taxes, the simplified system, penalties and an annual checklist',
    ],
    bonus:
      'An Excel sheet for orders, stock and returns with automatic withdrawal and refund deadlines',
  },

  'restaurants-cafes': {
    title: 'The Complete Legal Package for Restaurants and Cafés',
    tagline:
      'Every contract and regulation a restaurant or café owner needs, from the lease to the franchise, drafted precisely under the Egyptian law in force (Labour Law 14/2025, Public Establishments Law 154/2019, Food Safety Law 1/2017, Data Protection Law 151/2020).',
    audience:
      'Restaurant and café owners, food outlets and caterers, and anyone thinking of opening one or granting a franchise.',
    contents: [
      'Lease for restaurant or café premises (rent tied to the licence, assignment on sale of the restaurant)',
      'Chef / head-of-kitchen employment contract (ownership of recipes, food-cost incentives)',
      'Standard contract for service and kitchen staff (tips and service charge, custody, delivery)',
      'Supply contract for raw materials and foodstuffs (cold chain, traceability and recall)',
      'Cooperation agreement with delivery apps, plus a checklist of platform terms',
      'Restaurant management and operation contract',
      'Restaurant partnership agreement (right of first refusal, partner exit, arbitration)',
      'Commercial franchise agreement',
      'Catering and events contract (guaranteed numbers, cancellation)',
      'Confidentiality and recipe-protection agreement',
      'Internal food-safety regulations, with daily record forms',
      'Work organisation and penalties regulations',
      'Customer-data, marketing and complaints policy',
      'Practical guide: licences, inspection, taxes, trade mark',
    ],
    bonus: 'An Excel sheet for dish costing, stock and suggested price',
  },

  'schools-training': {
    title: 'The Complete Legal Package for Private Schools and Training Centres',
    tagline:
      'Every contract and policy a private school, training centre or course platform needs: from the parent contract and refund policy to child protection and minors’ data. Drafted under the Egyptian law in force (Labour Law 14/2025, Minister of Labour Decision 264/2025 regulating training, and Data Protection Law 151/2020, which treats children’s data as sensitive).',
    audience: 'Private schools, training centres, online course platforms and trainers.',
    contents: [
      'Student enrolment contract with a private school (fees, instalments, late payment, photography)',
      'Trainee course subscription contract (in person and online, electronic consent)',
      'Fees, refund and deferral policy',
      'Private-school teacher employment contract, with a child-protection undertaking',
      'Freelance trainer contract (ownership of content and recordings)',
      'Hall or training-premises lease',
      'Joint-programme partnership agreement (certificate, revenue sharing)',
      'Corporate training agreement for companies',
      'Student transport contract (buses, drivers, insurance)',
      'Students’ and minors’ data-protection policy, with parental consent for photography and publication',
      'Child-protection and professional-conduct policy, with an incident-report form',
      'Discipline and academic-integrity regulations',
      '6 declaration and certificate forms (medical, collection authorisation, trip, trainee undertaking, enrolment certificate, attendance certificate)',
      'Practical guide to licensing and operation',
    ],
    bonus: 'An Excel sheet for students, expenses and arrears',
  },

  'solar-energy': {
    title: 'The Complete Legal Package for Solar Companies and Projects',
    tagline:
      'A solar company’s contracts in one place, updated to the 2026 net-metering rules (25% local content, maintenance contracts, the PV-Hub platform) and the private-to-private electricity sale programme. It resolves the disputes that recur most: yield guarantees, meter delays, roof leaks and counterfeit panels.',
    audience:
      'Solar supply and installation companies, contractors, plant owners and factories installing systems.',
    contents: [
      'Supply, installation and commissioning contract for a solar system (turnkey)',
      'Operation and maintenance contract with performance indicators and response times',
      'Roof or land lease for a solar plant',
      'Net-metering and grid-connection annex, with the application document checklist',
      'Instalment sale of a system with retention of title',
      'Power purchase agreement between two private parties (for registered projects)',
      'Subcontract for the installation works',
      'Supply contract for panels and equipment (authenticity, factory warranty, exchange rate)',
      'Commission-based sales-partner agreement',
      'Warranty and performance certificate',
      'Testing, commissioning and handover minutes',
      'General conditions for quotations',
      'Practical guide: permitted business models, qualification and the rules',
    ],
    bonus: 'A feasibility calculator (capacity, cost, savings, payback, 25 years), plus a ready quotation',
  },

  ngos: {
    title: 'The Complete Legal Package for Associations and Civil Institutions',
    tagline:
      'Everything an association or civil institution needs from incorporation to funding, built on the text of Civil Work Law 149 of 2019 and its regulations (Decision 104/2021) with article numbers. It protects board members in the two most dangerous areas: foreign funding (the 30- and 60-working-day deadlines) and unlicensed fundraising (fines from EGP 100,000 to one million).',
    audience:
      'Associations and civil institutions and their boards, and anyone founding a new association.',
    contents: [
      'Articles of association for a civil association, with the founders’ schedule',
      'Articles of association for a civil institution',
      'Ordinary general assembly minutes, with the attendance sheet',
      'Extraordinary general assembly minutes (amendment, merger, removal, dissolution)',
      'Board minutes with portfolio allocation and the bank-delegation resolution',
      'Internal financial regulations',
      'Fundraising, grant-acceptance and funding policy',
      'Volunteering agreement',
      'Grant agreement with a donor (Egyptian or foreign)',
      'Employment contract for an association employee (tied to the project period)',
      'Partnership agreement to deliver a project or a sub-grant',
      'Conflict-of-interest policy and code of conduct, with an annual declaration',
      'Beneficiary and beneficiary-data protection policy, with a consent form',
      'Practical guide to registration, funding, obligations and penalties',
    ],
    bonus:
      'An Excel register of donations and grants that calculates the foreign-funds notification deadline and the objection period, and tracks budget against actual',
  },

  'content-creators': {
    title: 'The Complete Legal Package for Content Creators and Influencers',
    tagline:
      'Protect your income, your rights and your reputation: balanced campaign contracts that limit how long and for what a brand may use your content, management contracts that keep your accounts and money in your name, and appearance and disclosure forms aligned with the draft content-creator charter of honour (December 2026).',
    audience:
      'Content creators, influencers, podcasters, their managers and influencer-marketing agencies.',
    contents: [
      'Advertising campaign contract between an influencer and a brand',
      'Management and talent agreement (manager / agency)',
      'Cooperation agreement between content creators (shared channel or podcast)',
      'Social-media account management contract',
      'Video content production contract (filming and editing) with assignment of rights',
      'Parental consent for a child’s appearance in content',
      'Assignment of financial rights over content or a channel',
      'Licence to use published content',
      'Appearance and filming declarations, location release and podcast-guest release',
      'Ready disclosures and disclaimers (ads, affiliate, medical, financial, AI, competitions)',
      'Content-protection forms: infringement notice, platform report, report on hacking and extortion',
      'Practical guide: taxes, the VAT threshold, the simplified system, media law and the December 2026 charter',
    ],
    bonus:
      'An Excel sheet for campaigns and income that tracks outstanding fees, the end of usage rights and the EGP 500,000 threshold',
  },
}
