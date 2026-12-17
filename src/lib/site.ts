export const portfolioBasePath = "/work";

const email = "adarshbhardwaj9182@gmail.com";

export const site = {
  name: "Adarsh Bhardwaj Studio",
  shortName: "the studio",
  founder: "Adarsh Bhardwaj",
  domain: "adarshbhardwaj.space",
  url: `https://adarshbhardwaj.space${portfolioBasePath}`,
  tagline: "Independent AI & Product Agency",
  description:
    "Adarsh Bhardwaj Studio is an independent agency for AI agents, full-stack product development, and integrations. Explore our work and discuss your next project.",
  github: "https://github.com/Adarsh-9182",
  linkedin: "https://www.linkedin.com/in/adarsh-bhardwaj-925b31263",
  x: "https://x.com/adarshdevs",
  email,
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
} as const;
