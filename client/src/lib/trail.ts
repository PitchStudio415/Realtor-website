// Shared content for the Trail Map redesign (Oct 2026): the four core cities,
// reviews, and the "Start here" essentials. City numbers and offer guidance come
// from the one-page buyer playbooks (MLS, detached single-family, last 12 months).

export type CitySlug = "el-cerrito" | "albany" | "oakland" | "berkeley";

export interface CityTerm {
  title: string;
  body: string;
  link?: { label: string; href: string };
}

export interface TrailCity {
  slug: CitySlug;
  name: string;
  /** CSS custom property holding the city's trail color. */
  color: string;
  /** Hex of the same color, for SVG fills. */
  hex: string;
  median: string;
  saleToList: string;
  daysOnMarket: string;
  overAsking: string;
  sales: number;
  /** Scope line under the stats. */
  scope: string;
  /** One-line description for cards. */
  note: string;
  lede: string;
  overListLine: string;
  offerIntro?: string;
  offer: CityTerm[];
  taxes: CityTerm[];
  playbookUrl: string;
  metaTitle: string;
  metaDescription: string;
  /** Blog posts about this city, newest first. */
  posts: string[];
}

const TRANSFER_TABLE = { label: "Transfer tax rate table", href: "https://chicagotitleconnection.com/transfertax.htm" };

const SEWER = (ebmud: boolean): CityTerm => ({
  title: "Sewer lateral",
  body: ebmud
    ? "The private sewer lateral needs an EBMUD compliance certificate at sale, usually $6,500 to $10,000 if work is needed. We settle who pays up front."
    : "The private sewer lateral must be certified compliant at sale, usually $6,500 to $10,000 if work is needed. We settle who pays up front.",
});

const WAIVE_OFFER: CityTerm[] = [
  { title: "Waive inspection", body: "You read the seller's reports already. No surprises." },
  { title: "Waive appraisal", body: "If it appraises low, you cover the gap in cash. Rare, but know that number before you write." },
  { title: "Loan contingency", body: "Keeping it is safer. Releasing it is stronger. Release only once fully underwritten." },
  { title: "Close in 14 to 17 days", body: "We can go up to 21 if we need to. A clean, quick close often beats a few thousand dollars." },
];

const PROTECTED_OFFER = (inspectionDays: string): CityTerm[] => [
  { title: "Short inspection", body: `Keep it, but short: ${inspectionDays} is common here. Waiving is an option on the most competitive homes.` },
  { title: "Appraisal, 14 days", body: "Often kept. If it appraises low, you can renegotiate or cover the gap in cash." },
  { title: "Loan, 14 days", body: "Often kept. Release once you are fully underwritten." },
  { title: "Close in 14 to 21 days", body: "A clean, on-time close still makes your offer stronger." },
];

export const CITIES: Record<CitySlug, TrailCity> = {
  "el-cerrito": {
    slug: "el-cerrito",
    name: "El Cerrito",
    color: "var(--elcerrito)",
    hex: "#a86d0e",
    median: "$1.18M",
    saleToList: "115%",
    daysOnMarket: "14 days",
    overAsking: "86%",
    sales: 175,
    scope: "All El Cerrito neighborhoods, detached single-family homes, last 12 months",
    note: "Hillside views, BART on both ends, and the most room to negotiate of the four.",
    lede: "From the flats to the hills, homes here move fast and sell over asking. Here is where the market stands and how to write the offer that gets picked.",
    overListLine: "Homes list low on purpose. The typical home sold 15% over list, and the highest number still loses if it misses the seller's terms.",
    offerIntro: "Buyers here are more protected than in Berkeley. You can usually keep your contingencies, just on shorter timelines.",
    offer: PROTECTED_OFFER("7 to 10 days"),
    taxes: [
      { title: "City transfer tax", body: "1.2%, split between buyer and seller. Contra Costa County's 0.11% is paid by the seller.", link: TRANSFER_TABLE },
      { title: "Property tax", body: "A 1% base plus local assessments and bonds. Prorated at closing. We confirm the exact figure before you offer." },
      SEWER(true),
    ],
    playbookUrl: "/el-cerrito-buyer-playbook",
    metaTitle: "Buying a Home in El Cerrito: Prices, Offers & Taxes",
    metaDescription:
      "Buying in El Cerrito: median $1.18M, 86% sold over asking. How listings move, what a winning offer looks like, transfer tax and sewer lateral rules, from a local Realtor.",
    posts: ["living-in-el-cerrito-local-guide", "el-cerrito-buyer-window-2026", "el-cerrito-vs-richmond-vs-hercules-where-to-buy-2026", "west-contra-costa-county-market-outlook-2026"],
  },
  albany: {
    slug: "albany",
    name: "Albany",
    color: "var(--albany)",
    hex: "#7d4aa8",
    median: "$1.40M",
    saleToList: "125%",
    daysOnMarket: "13 days",
    overAsking: "73%",
    sales: 90,
    scope: "All Albany neighborhoods, detached single-family homes, last 12 months",
    note: "One square mile, top-rated schools, and very few homes for sale at any time.",
    lede: "Albany is one square mile, and homes here move fast and sell over asking. Here is where the market stands and how to write the offer that gets picked.",
    overListLine: "Homes list low on purpose. The typical home sold 25% over list, and the highest number still loses if it misses the seller's terms.",
    offerIntro: "Buyers here are more protected than in Berkeley. You can usually keep your contingencies, just on shorter timelines.",
    offer: PROTECTED_OFFER("7 days"),
    taxes: [
      { title: "City transfer tax", body: "1.5%, split between buyer and seller. The county's 0.11% is paid by the seller.", link: TRANSFER_TABLE },
      { title: "Property tax", body: "A 1% base plus local parcel taxes and bonds, which add up in Albany. Prorated at closing. We confirm the exact figure before you offer." },
      SEWER(true),
    ],
    playbookUrl: "/albany-buyer-playbook",
    metaTitle: "Buying a Home in Albany, CA: Prices, Offers & Taxes",
    metaDescription:
      "Buying in Albany: median $1.40M, 73% sold over asking. How listings move, what a winning offer looks like, transfer tax and sewer lateral rules, from a local Realtor.",
    posts: ["albany-neighborhood-guide", "berkeley-neighborhood-guide"],
  },
  oakland: {
    slug: "oakland",
    name: "Oakland",
    color: "var(--oakland)",
    hex: "#2c7a4f",
    median: "$1.50M",
    saleToList: "123%",
    daysOnMarket: "14 days",
    overAsking: "86%",
    sales: 386,
    scope: "Rockridge, Temescal & the Oakland Hills, detached single-family homes, last 12 months",
    note: "Rockridge, Temescal, and the Oakland Hills: walkable pockets and view homes, priced block by block.",
    lede: "In Rockridge, Temescal, and the Oakland Hills, homes move fast and sell over asking. Here is where the market stands and how to write the offer that gets picked.",
    overListLine: "Homes list low on purpose. The typical home sold 23% over list, and the highest number still loses if it misses the seller's terms.",
    offer: WAIVE_OFFER,
    taxes: [
      { title: "City transfer tax", body: "1% up to $300K, 1.5% to $2M, 1.75% to $5M, 2.5% above, split between buyer and seller. The county's 0.11% is paid by the seller.", link: TRANSFER_TABLE },
      { title: "Property tax", body: "Plan for about 1.2% to 1.4% of the price per year, including local assessments. Prorated at closing." },
      { title: "Fire zone and insurance", body: "Many hills homes sit in a state Very High Fire Hazard Severity Zone, and the disclosure report will say so. Get an insurance quote before you write." },
      SEWER(false),
    ],
    playbookUrl: "/oakland-buyer-playbook",
    metaTitle: "Buying in Oakland: Rockridge, Temescal & the Hills",
    metaDescription:
      "Buying in Rockridge, Temescal or the Oakland Hills: median $1.50M, 86% sold over asking. How listings move, winning offers, transfer tax tiers and fire-zone insurance.",
    posts: ["oakland-neighborhood-guide", "berkeley-neighborhood-guide"],
  },
  berkeley: {
    slug: "berkeley",
    name: "Berkeley",
    color: "var(--berkeley)",
    hex: "#2b5fb8",
    median: "$1.64M",
    saleToList: "128%",
    daysOnMarket: "14 days",
    overAsking: "84%",
    sales: 593,
    scope: "All Berkeley neighborhoods, detached single-family homes, last 12 months",
    note: "A dozen neighborhoods from the flats to the hills, and the most competitive market of the four.",
    lede: "From the flats to the hills, homes here move fast and sell over asking. Here is where the market stands and how to write the offer that gets picked.",
    overListLine: "Homes list low on purpose. The typical home sold 28% over list, and the highest number still loses if it misses the seller's terms.",
    offer: WAIVE_OFFER,
    taxes: [
      { title: "City transfer tax", body: "1.5% up to $1.7M, 2.5% above, split between buyer and seller. The county's 0.11% is paid by the seller.", link: TRANSFER_TABLE },
      { title: "Property tax", body: "Plan for about 1.2% to 1.4% of the price per year, including local assessments." },
      { title: "Energy rule (BESO)", body: "Required energy assessment at sale. You see the score and upgrades before you close.", link: { label: "berkeleyca.gov/BESO", href: "https://berkeleyca.gov/BESO" } },
      SEWER(false),
    ],
    playbookUrl: "/berkeley-buyer-playbook",
    metaTitle: "Buying a Home in Berkeley: Prices, Offers & Taxes",
    metaDescription:
      "Buying in Berkeley: median $1.64M, 84% sold over asking. How listings move, what a winning offer looks like, transfer tax, BESO and sewer lateral rules, from a local Realtor.",
    posts: ["berkeley-neighborhood-guide", "oakland-neighborhood-guide", "el-cerrito-buyer-window-2026", "east-bay-market-update-spring-2026"],
  },
};

/** West to east, cheapest to priciest: the order of the elevation profile. */
export const CITY_ORDER: CitySlug[] = ["el-cerrito", "albany", "oakland", "berkeley"];
/** Most to least expensive: the order cities are listed everywhere except the price chart. */
export const CITY_CARD_ORDER: CitySlug[] = ["berkeley", "oakland", "albany", "el-cerrito"];

export const cityPath = (slug: CitySlug) => `/buying-in-${slug}`;

export const NEARBY = [
  { name: "Richmond", href: "/cities/richmond" },
  { name: "Kensington", href: "/neighborhoods/kensington" },
  { name: "Pinole", href: "/cities/pinole" },
  { name: "Hercules", href: "/cities/hercules" },
  { name: "San Pablo", href: "/cities/san-pablo" },
  { name: "El Sobrante", href: "/cities/el-sobrante" },
];

export const PHONE = "(415) 819-8312";
export const SMS = "sms:+14158198312";
export const TEL = "tel:+14158198312";
export const EMAIL = "Muzamil@risegroup.com";
export const CALENDLY = "https://calendly.com/muzamil-risegroup/30min";
export const GOOGLE_URL = "https://www.google.com/maps?cid=4248271409235072484";
export const ZILLOW_URL = "https://www.zillow.com/profile/muzamil7";
export const INSTAGRAM_URL = "https://www.instagram.com/muzamilkhan.realtor";

export const START_HERE: { topic: string; slug: string }[] = [
  { topic: "Budget", slug: "down-payment-help-east-bay-first-time-buyers" },
  { topic: "The house", slug: "what-i-check-older-east-bay-home-first-time-buyer" },
  { topic: "The offer", slug: "first-home-offer-mistakes" },
];

export interface Review {
  quote: string;
  short: string;
  name: string;
  meta: string;
}

export const REVIEWS: Review[] = [
  {
    quote:
      "Muzamil is a trusted, proactive advisor whose market expertise guided us seamlessly from bidding to closing. Extremely responsive and communicative daily, he went above and beyond with our lender and title company. We can’t recommend him highly enough!",
    short: "A trusted, proactive advisor whose market expertise guided us seamlessly from bidding to closing.",
    name: "Dominic T.",
    meta: "Berkeley, December 2026",
  },
  {
    quote:
      "Muzamil did an outstanding job getting us the home of our dreams. He was able to negotiate a price that saved us from a bidding war which saved us thousands.",
    short: "He was able to negotiate a price that saved us from a bidding war, which saved us thousands.",
    name: "Karen & Dave",
    meta: "Benicia, August 2026",
  },
  {
    quote:
      "Muzamil helped me find my perfect home from three time zones away. He arranged an entire weekend of tours and guided me through an especially tricky closing.",
    short: "Muzamil helped me find my perfect home from three time zones away.",
    name: "Jimmy Moore",
    meta: "Relocated to the Bay Area, July 2026",
  },
  {
    quote:
      "Muzamil went above and beyond by making multiple trips to meet and coordinate with contractors on our behalf when we weren't able to be there.",
    short: "He went above and beyond, coordinating contractors on our behalf.",
    name: "Timothy",
    meta: "South San Francisco, March 2026",
  },
  {
    quote: "He walked us through the process from start to finish in a way that felt smooth and manageable.",
    short: "He walked us through the process from start to finish.",
    name: "Tenisi Elena",
    meta: "Pittsburg, February 2026",
  },
];

export const STORIES = [
  { src: "/videos/client-story-durham.mp4", poster: "/videos/client-story-durham-poster.jpg", title: "Karen and Dave, Benicia" },
  { src: "/videos/client-story-camelia.mp4", poster: "/videos/client-story-camelia-poster.jpg", title: "Sold in Berkeley" },
  { src: "/videos/client-story-warren.mp4", poster: "/videos/client-story-warren-poster.jpg", title: "Welcome home, Pittsburg" },
];

/** "What I do vs. a standard realtor" rows. Only claims Muzamil confirmed he does for every client. */
export const BUYER_COMPARE = [
  { label: "Reading the house", me: "I walk the home with you. With 15 years in construction, I point out what's solid, what may be wrong, and what it would take to fix.", them: "Questions about condition wait for the inspection report." },
  { label: "Repair costs", me: "A rough cost for the repairs I see, before you write an offer.", them: "Repair costs come out after you're in contract." },
  { label: "Disclosures", me: "I read the full disclosure packet and give you a plain-English summary of what matters.", them: "The packet is forwarded for you to read on your own." },
  { label: "Inspections", me: "I'm at the inspection in person and walk the findings with you.", them: "The inspector sends a report and you sort through it." },
  { label: "Pricing your offer", me: "Your number comes from comparable sales in my city playbooks, built on MLS data.", them: "Offers start from the list price." },
  { label: "Offer strategy", me: "We plan price, timing, and contingencies around what the seller needs.", them: "Price is the main lever." },
  { label: "Your team", me: "My lenders, insurance brokers, contractors, pest and general inspectors, and engineers, so you never spin your wheels.", them: "You find and vet each vendor yourself." },
  { label: "Negotiating repairs", me: "Credits and price changes backed by real repair numbers.", them: "Requests built on rough guesses." },
  { label: "Reaching me", me: "I keep my client list small, so your calls and texts get answered.", them: "Busy rosters and slower callbacks." },
];

export const SELLER_COMPARE = [
  { label: "Pricing", me: "Your price comes from recent sales and the homes you're competing with right now.", them: "Price set from list prices and online estimates." },
  { label: "Before you list", me: "I walk your home with a builder's eye and tell you what a buyer's inspector will likely flag.", them: "Issues surface during the buyer's inspection." },
  { label: "Prep", me: "Only the repairs and staging that earn their cost back.", them: "Long upgrade lists that may not pay off." },
  { label: "Disclosures", me: "I review your disclosures and pre-inspections with you, so buyers get a clear, complete story.", them: "Forms filled out and sent along." },
  { label: "Your team", me: "Contractors, pest and general inspectors, and engineers I trust for pre-inspections and repairs.", them: "You line up each vendor yourself." },
  { label: "Comparing offers", me: "Every offer side by side: price, terms, contingencies, and buyer strength.", them: "The highest price wins by default." },
  { label: "Buyer inspections", me: "I'm there for the buyer's inspections and answer repair requests with real numbers.", them: "Repair requests negotiated on rough estimates." },
  { label: "Reaching me", me: "I keep my client list small, so your calls and texts get answered.", them: "Busy rosters and slower callbacks." },
];

/** Seller disclosures FAQ: rendered on /seller-hub/disclosures and emitted as FAQPage schema. */
export const DISCLOSURE_FAQ = [
  { q: "What happens if a seller doesn't disclose in California?", a: "If disclosures arrive after an offer is accepted, the buyer gets a short window to cancel. After closing, a buyer who finds a problem the seller knew about can sue the seller for damages. Disclosing up front is the best protection." },
  { q: "What does a California seller have to disclose?", a: "Anything you know about that affects the home's value or desirability: past repairs, known defects, insurance claims, permit status, HOA issues, neighborhood nuisances, and a death on the property in the last three years." },
  { q: "If I sell as-is, do I still have to disclose?", a: "Yes. As-is means you won't make repairs. You still have to disclose what you know about the home." },
  { q: "How long does a buyer have to cancel after getting disclosures?", a: "If disclosures are delivered after the offer is accepted, the buyer has three days to cancel when they're handed over in person, or five days when they're mailed. I have disclosures ready before we list, so that window never comes up." },
  { q: "Is California a non-disclosure state?", a: "No. Sale prices become public record in California, and sellers must disclose known issues with the home." },
];

export const NO_AGENT_FAQ = [
  { q: "Can I buy a home in El Cerrito without an agent?", a: "Yes. You run each step yourself: touring, reading the disclosures, writing the offer, and managing escrow through closing." },
  { q: "Who writes the offer if I don't have an agent?", a: "You can, using the California Residential Purchase Agreement, or a real estate attorney can draft or review it for you." },
  { q: "How much is the deposit?", a: "About 3% of the price. You wire it to escrow once your offer is accepted." },
  { q: "Do I need my own inspectors?", a: "Yes. Hire your own home and pest inspectors. You choose them, you pay them, and their reports work for you." },
  { q: "How do I pick my offer price?", a: `Start from recent comparable sales, not the asking price. In El Cerrito, ${CITIES["el-cerrito"].overAsking} of homes sold over asking in the last 12 months.` },
];
