export const site = {
  name: "S M Limon Parvez",
  initials: "LP",
  email: "leemonparvez@gmail.com",
  github: "https://github.com/smlimonparvez",
  linkedin: "https://www.linkedin.com/in/smlimonparvez",
  x: "https://x.com/smlimonparvez",
  roles: ["Developer", "Researcher", "Founder", "Educator"],
  journeys: [
    { n: "01", slug: "developer", title: "Developer", icon: "code", line: "Full-stack products with Next.js, Node and PostgreSQL.", stats: [["40", "repos"], ["1.8", "yrs pro"], ["20+", "tools"]], tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Go"] },
    { n: "02", slug: "research", title: "Academic and research", icon: "school", line: "Folklore studies, now social and cultural anthropology at Cologne.", stats: [["BSS", "Folklore"], ["MSS", "Folklore"], ["M.A.", "Cologne"]], tags: ["Folklore", "Anthropology", "Folk media"] },
    { n: "03", slug: "entrepreneur", title: "Entrepreneur", icon: "rocket", line: "Websites and e-commerce for clients, built at Xenone Studio.", stats: [["Web", "agency"], ["Woo", "Commerce"], ["MERN", "builds"]], tags: ["WordPress", "WooCommerce", "React", "MongoDB"] },
    { n: "04", slug: "educator", title: "Educator and social", icon: "heart", line: "Sharing what I learn about code, culture and communication.", stats: [["Folk", "media"], ["Comm.", "& dev"], ["More", "soon"]], tags: ["Teaching", "Communication", "Community"] },
  ],
  get paths() { return this.journeys.map((j) => ({ n: j.n, title: j.title, href: `/journey/${j.slug}` })); },
  // From LinkedIn export — used by later pages.
  experience: [
    { role: "Full-Stack Developer", org: "Xenone Studio", period: "Apr 2024 – Dec 2025", place: "Dhaka" },
  ],
  education: [
    { degree: "M.A. Social and Cultural Anthropology", org: "University of Cologne", period: "Enrolled" },
    { degree: "B.Sc. Computer Science", org: "University of the People", period: "2025" },
    { degree: "MSS, Folklore Studies", org: "Islamic University, Bangladesh", period: "2024 – 2025" },
    { degree: "BSS, Folklore Studies", org: "Islamic University, Bangladesh", period: "2019 – 2024" },
  ],
};
