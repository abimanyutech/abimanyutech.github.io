// All service data in one place.
// Later, this will come from the API (GET /api/services) instead.

export const CATEGORIES = [
  { id: "cleaning", name: "Cleaning" },
  { id: "salon", name: "Salon at home" },
  { id: "ac", name: "AC repair" },
  { id: "plumbing", name: "Plumbing" },
  { id: "electrician", name: "Electrician" },
];

// price: set your real price in rupees (number), e.g. 499
// duration: e.g. "2 hrs"
// Left as null for now so we don't show made-up numbers.
export const SERVICES = [
  {
    id: "home-deep-cleaning",
    category: "cleaning",
    name: "Full home deep cleaning",
    desc: "Kitchen, bathrooms, floors and windows, done in one visit.",
    price: null,
    duration: null,
  },
  {
    id: "bathroom-deep-clean",
    category: "cleaning",
    name: "Bathroom deep clean",
    desc: "Tiles, fittings and floor scrubbed and disinfected.",
    price: null,
    duration: null,
  },
  {
    id: "ac-service",
    category: "ac",
    name: "AC service (split / window)",
    desc: "Filter and coil cleaning plus a cooling check.",
    price: null,
    duration: null,
  },
  {
    id: "tap-leak-repair",
    category: "plumbing",
    name: "Tap and leak repair",
    desc: "Fix dripping taps, leaking pipes and blocked drains.",
    price: null,
    duration: null,
  },
  {
    id: "fan-light-install",
    category: "electrician",
    name: "Fan or light installation",
    desc: "Ceiling fans, lights and switchboards fitted safely.",
    price: null,
    duration: null,
  },
  {
    id: "haircut-home",
    category: "salon",
    name: "Haircut at home",
    desc: "A stylist visits with their own kit, at your time.",
    price: null,
    duration: null,
  },
];

export function categoryName(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  return cat ? cat.name : id;
}
