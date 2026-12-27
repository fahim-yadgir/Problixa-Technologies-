export const products = [
  { slug: "gymopsflow", name: "GymOpsFlow", image: "https://gymopsflow.problixa.com/icon-192.png", category: "Business Management Software", status: "Live",
    description: "A gym management app for running daily gym operations, from billing records to receipts.",
    features: ["Receipts", "Add-on pricing", "Android app"],
    benefits: ["Gym records kept in one place", "Receipts ready for members"], appUrl: "https://gymopsflow.problixa.com" },
  { slug: "billlezzet", name: "billLezzet", image: "https://billlezzet.problixa.com/icon.png", category: "Point of Sale Software", status: "Live",
    description: "Point of sale software from Problixa for handling billing at the counter.",
    features: ["Point of sale", "Billing"],
    benefits: ["Billing handled in software instead of on paper"], appUrl: "https://billlezzet.problixa.com/" },
  { slug: "vehicle-service-platform", name: "Vehicle Service Platform", category: "Business Management Software", status: "In Development",
    description: "A vehicle servicing and online booking management platform.",
    features: ["Online booking", "Service management"] },
];
export const getProduct = (slug) => products.find((p) => p.slug === slug);