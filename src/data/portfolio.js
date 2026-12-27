export const projects = [
  { slug: "gymopsflow", name: "GymOpsFlow", type: "Internal project",
    overview: "Problixa's gym management product.",
    problem: "Gyms need one place to handle daily records and billing.",
    solution: "A web and Android app with receipts and add-on pricing.",
    features: ["Receipts", "Add-on pricing"], tech: ["React", "Redux", "Capacitor", "Express", "MongoDB"],
    screenshots: [], liveUrl: "https://gymopsflow.problixa.com" },
];
export const getProject = (slug) => projects.find((p) => p.slug === slug);
